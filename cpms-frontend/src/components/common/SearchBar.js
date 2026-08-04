import { Search } from "lucide-react";

function SearchBar({

    placeholder = "Search...",

}) {

    return (

        <div className="relative">

            <Search
                size={18}
                className="
                    absolute
                    left-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                "
            />

            <input

                type="text"

                placeholder={placeholder}

                className="
                    w-72
                    pl-10
                    pr-4
                    py-2
                    rounded-xl
                    border
                    border-slate-300
                    outline-none
                    focus:ring-2
                    focus:ring-blue-500
                "

            />

        </div>

    );

}

export default SearchBar;