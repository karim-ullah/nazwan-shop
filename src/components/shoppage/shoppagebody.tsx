import ShopPageLeft from "./shopPageLeft";
import ShopPageRight, { type ResultsProps } from "./shopPageRight";

type ShopPageBodyProps = ResultsProps & {
  category: string;
  setCategory: (value: string) => void;
  clearFilters: () => void;
};

const ShopPageBody = ({ category, setCategory, clearFilters, ...results }: ShopPageBodyProps) => (
  <div className="grid grid-cols-1 md:grid-cols-[1fr_4fr] gap-5 my-10">
    <ShopPageLeft category={category} setCategory={setCategory} clearFilters={clearFilters} />
    <ShopPageRight {...results} />
  </div>
);

export default ShopPageBody;
