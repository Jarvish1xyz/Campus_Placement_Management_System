function FormField({

    label,
    name,
    value,
    onChange,
    error,
    type = "text",
    placeholder

}) {

    return (

        <div className="mb-5">

            <label className="block mb-2 text-sm font-semibold">

                {label}

            </label>

            <input

                type={type}

                name={name}

                value={value}

                onChange={onChange}

                placeholder={placeholder}

                className={`
                    w-full
                    rounded-xl
                    border
                    px-4
                    py-3
                    outline-none
                    transition
                    ${error
                        ? "border-red-500"
                        : "border-slate-300 focus:border-blue-500"}
                `}

            />

            <span className="text-red-500 text-sm mt-1 block h-5">

                {error}

            </span>

        </div>

    );

}

export default FormField;