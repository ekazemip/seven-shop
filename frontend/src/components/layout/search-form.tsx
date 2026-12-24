import SvgSearchIcon from '../icons/search-icon';
import Button from '../ui/button';
import Input from '../ui/input';

export default function SearchForm({ id }: { id: string }) {
  return (
    <form action="/products" method="get" className="w-full ">
      <Input
        label="جست‌وجوی کالا"
        id={id}
        name="q"
        hideLabel={true}
        placeholder="جستجوی یخچال، لباسشویی"
        endAdornment={
          <Button
            className="size-11 min-h-0! p-0! rounded-full! shrink-0"
            variant="ghost"
            type="submit"
            aria-label="جست‌وجو"
          >
            <SvgSearchIcon className=""></SvgSearchIcon>
          </Button>
        }
      ></Input>
    </form>
  );
}
