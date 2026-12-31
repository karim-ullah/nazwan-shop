"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
type CategoryProps = {
  category: string;
  setCategory: (value: string) => void;
  clearFilters: () => void;
};

const ShopPageLeft = ({ category, setCategory, clearFilters }: CategoryProps) => {
  const categories = [
    "",
    "Panjabi",
    "Jubba",
    "Attar",
    "Tupi",
    "Watches",
  ];
  return (
    <div className="min-w-0 hidden md:block">
      <div>
        <div className="flex-between pb-5">
          <span className="text-lg font-inter font-medium">Filter by</span>
          <button className="cursor-pointer" type="button" onClick={clearFilters}>Clear all</button>
        </div>
        <div className="border-t border-b py-5">
          <span className="text-lg font-inter font-medium">Category</span>
          <FieldSet className="mt-5">
            <FieldGroup className="gap-3">
              {categories.map((option) => (
                <Field key={option} orientation={"horizontal"}>
                  <Checkbox
                    id={`category-${option}`}
                    checked={category === option}
                    onCheckedChange={(checked) => setCategory(checked ? option : "")}
                  />
                  <FieldLabel
                    htmlFor={`category-${option}`}
                    className="font-normal"
                  >
                    {option || "All Essentials"}
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
        </div>
      </div>
    </div>
  );
};

export default ShopPageLeft;
