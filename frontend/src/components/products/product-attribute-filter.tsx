'use client';

import { AttributeFilter } from '@/lib/api/types';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';

export default function ProductAttributeFilter({ attributes }: { attributes: AttributeFilter[] }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const attribute_id = searchParams.get('attribute_id');
  const attribute_value = searchParams.get('attribute_value');
  function handleAttributeChange({
    selectedId,
    selectedValue,
  }: {
    selectedId: number;
    selectedValue: string;
  }) {
    const query = new URLSearchParams(searchParams.toString());
    if (selectedValue) {
      query.set('attribute_id', String(selectedId));
      query.set('attribute_value', selectedValue);
    } else if (attribute_id === String(selectedId)) {
      query.delete('attribute_id');
      query.delete('attribute_value');
    }
    query.delete('page');
    const queryString = query.toString();
    const address = queryString ? `${pathName}?${queryString}` : pathName;
    router.push(address);
  }
  return attributes.map((attribute) => {
    const selectedValue = attribute_id === String(attribute.id) ? attribute_value ?? '' : '';
    return (
      <div key={attribute.id}>
        <p>{attribute.title}</p>
        <select
          name=""
          id=""
          value={selectedValue}
          onChange={(event) =>
            handleAttributeChange({
              selectedId: attribute.id,
              selectedValue: event.currentTarget.value,
            })
          }
        >
          <option value="">همه موارد</option>
          {attribute.values.map((value) => {
            return (
              <option key={value} value={value}>
                {value}
              </option>
            );
          })}
        </select>
      </div>
    );
  });
}
