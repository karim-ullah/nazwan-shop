import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { SearchIcon } from "lucide-react";

const Search = () => {
  return (
    <div className="min-w-0 w-full">
      <InputGroup className="h-11 w-full min-w-0 rounded-md bg-[#F3EEE4] px-2 lg:w-[400px]">
        <InputGroupInput
          className="input:placeholder:font-inter font-regular text-sm"
          placeholder="Search products and more..."
        />
        <InputGroupAddon align="inline-end">
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
};

export default Search;
