from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.permissions import AllowAny
from .models import (
    Brand,
    Category,
    Product,
    ProductVariant,
    ProductImage,
    ProductAttributeValue,
    VariantValue,
    AttributeDefinition,
)
from .serializers import (
    BrandSerializer,
    CategorySerializer,
    ProductListSerializer,
    ProductDetailSerializer,
    AttributeFilterSerializer,
)
from rest_framework.viewsets import ReadOnlyModelViewSet
from common.responses import success_helper
from django.db.models import Min, Q, Exists, OuterRef, Prefetch, F
from django.db.models.functions import Coalesce
from decimal import Decimal, InvalidOperation
from rest_framework.exceptions import ValidationError


class ProductListView(ListAPIView):
    serializer_class = ProductListSerializer
    permission_classes = [AllowAny]
    final_price = Coalesce("variants__discount_price", "variants__base_price")
    queryset = (
        Product.objects.filter(is_active=True)
        .order_by("id")
        .select_related("brand")
        .prefetch_related(
            Prefetch(
                "images",
                queryset=ProductImage.objects.order_by("id"),
                to_attr="listing_images",
            )
        )
        .annotate(
            display_price=Min(final_price, filter=Q(variants__stock__gt=0)),
            is_in_stock=Exists(
                ProductVariant.objects.filter(product_id=OuterRef("pk"), stock__gt=0)
            ),
        )
    )

    def get_queryset(self):
        queryset = super().get_queryset()
        category = self.request.query_params.get("category")
        if category:
            queryset = queryset.filter(category__slug=category)
        brand = self.request.query_params.get("brand")
        if brand:
            queryset = queryset.filter(brand__slug=brand)
        in_stock = self.request.query_params.get("in_stock")
        if in_stock == "true":
            queryset = queryset.filter(is_in_stock=True)
        search = self.request.query_params.get("search")
        if search:
            search = search.strip()
            if search != "":
                queryset = queryset.filter(
                    Q(name__icontains=search)
                    | Q(brand__title__icontains=search)
                    | Q(category__title__icontains=search)
                )
        min_price = self.request.query_params.get("min_price")
        min_price_value = None
        max_price_value = None
        if min_price is not None:
            try:
                min_price_value = Decimal(min_price)
            except InvalidOperation:
                raise ValidationError({"min_price": "حداقل قیمت باید عدد معتبر باشد ."})

            if not min_price_value.is_finite() or min_price_value < 0:
                raise ValidationError(
                    {"min_price": "حداقل قیمت باید عددی محدود و نامنفی باشد."}
                )
            queryset = queryset.filter(display_price__gte=min_price_value)
        max_price = self.request.query_params.get("max_price")
        if max_price is not None:
            try:
                max_price_value = Decimal(max_price)
            except InvalidOperation:
                raise ValidationError(
                    {"max_price": "حداکثر قیمت باید عدد معتبر باشد ."}
                )
            if not max_price_value.is_finite() or max_price_value < 0:
                raise ValidationError(
                    {"max_price": "حداکثر قیمت باید عددی محدود و نامنفی باشد ."}
                )
            queryset = queryset.filter(display_price__lte=max_price_value)
            if (
                min_price_value is not None
                and max_price_value is not None
                and min_price_value > max_price_value
            ):
                raise ValidationError(
                    {"min_price": "حداقل قیمت نمی تواند بیشتر از حداکثر قیمت باشد"}
                )

        ordering = self.request.query_params.get("ordering")
        if ordering == "newest":
            queryset = queryset.order_by("-created_at", "-id")
        elif ordering == "cheapest":
            queryset = queryset.order_by(F("display_price").asc(nulls_last=True), "id")
        elif ordering == "expensive":
            queryset = queryset.order_by(F("display_price").desc(nulls_last=True), "id")

        attribute_id = self.request.query_params.get("attribute_id")
        attribute_value = self.request.query_params.get("attribute_value")
        if (attribute_id is None and attribute_value is not None) or (
            attribute_value is None and attribute_id is not None
        ):
            raise ValidationError(
                {"attribute": "شناسه و مقدار ویژگی باید با هم ارسال شوند ."}
            )
        if attribute_value is not None and attribute_id is not None:
            try:
                attribute_id = int(attribute_id)
                cleaned_attribute_value = attribute_value.strip()

            except ValueError:
                raise ValidationError({"attribute_id": "ویژگی مورد نظر یافت نشد ."})
            if attribute_id <= 0:
                raise ValidationError({"attribute_id": "ویژگی مورد نظر یافت نشد ."})
            if cleaned_attribute_value == "":
                raise ValidationError({"attribute_value": "ویژگی مورد نظر یافت نشد ."})
            matching_attributes = ProductAttributeValue.objects.filter(
                product_id=OuterRef("pk"),
                attribute_id=attribute_id,
                value=cleaned_attribute_value,
            )
            queryset = queryset.filter(Exists(matching_attributes))
        return queryset


class BrandViewSet(ReadOnlyModelViewSet):
    queryset = Brand.objects.filter(is_active=True).order_by("id")
    serializer_class = BrandSerializer
    lookup_field = "slug"
    permission_classes = [AllowAny]

    def retrieve(self, request, *args, **kwargs):
        response = super().retrieve(request, *args, **kwargs)
        return success_helper(data=response.data, status_code=response.status_code)


class CategoryViewSet(ReadOnlyModelViewSet):
    queryset = (
        Category.objects.filter(is_active=True).order_by("id").select_related("parent")
    )
    serializer_class = CategorySerializer
    lookup_field = "slug"
    permission_classes = [AllowAny]

    def retrieve(self, request, *args, **kwargs):
        response = super().retrieve(request, *args, **kwargs)
        return success_helper(data=response.data, status_code=response.status_code)


class ProductDetailView(RetrieveAPIView):
    queryset = (
        Product.objects.filter(is_active=True)
        .select_related("brand", "category__parent")
        .prefetch_related(
            Prefetch(
                "images",
                queryset=ProductImage.objects.filter(image__isnull=False)
                .exclude(image="")
                .order_by("id")
                .select_related("variant"),
            ),
            Prefetch(
                "attribute_values",
                queryset=ProductAttributeValue.objects.select_related(
                    "attribute"
                ).order_by("attribute_id", "id"),
            ),
            Prefetch(
                "variants",
                queryset=ProductVariant.objects.order_by("id").prefetch_related(
                    Prefetch(
                        "values",
                        VariantValue.objects.select_related("attribute").order_by(
                            "attribute_id", "id"
                        ),
                    )
                ),
            ),
        )
    )
    serializer_class = ProductDetailSerializer
    lookup_field = "slug"
    permission_classes = [AllowAny]

    def retrieve(self, request, *args, **kwargs):
        response = super().retrieve(request, *args, **kwargs)
        return success_helper(data=response.data, status_code=response.status_code)


class AttributeFilterListView(ListAPIView):
    serializer_class = AttributeFilterSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        category = self.request.query_params.get("category")
        if not category:
            raise ValidationError("دسته بندی الزامی است.")
        return AttributeDefinition.objects.filter(
            category__slug=category, category__is_active=True
        ).order_by("id")
