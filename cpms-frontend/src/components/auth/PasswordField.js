import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function PasswordField({

    label,
    name,
    value,
    onChange,
    error

}) {

    const [show, setShow] = useState(false);

    return (

        <div className="mb-5">

            <label className="block mb-2 text-sm font-semibold">

                {label}

            </label>

            <div className="relative">

                <input

                    type={show ? "text" : "password"}

                    name={name}

                    value={value}

                    onChange={onChange}

                    className={`
                        w-full
                        rounded-xl
                        border
                        px-4
                        py-3
                        pr-12
                        outline-none
                        ${error
                            ? "border-red-500"
                            : "border-slate-300 focus:border-blue-500"}
                    `}

                />

                <button

                    type="button"

                    onClick={() => setShow(!show)}

                    className="absolute right-4 top-3.5"

                >

                    {show ? <EyeOff size={18}/> : <Eye size={18}/>}

                </button>

            </div>

            <span className="text-red-500 text-sm mt-1 block h-5">

                {error}

            </span>

        </div>

    );

}

export default PasswordField;