function RoleSelector({

    role,
    setRole

}) {

    return (

        <div className="grid grid-cols-2 bg-slate-100 rounded-xl p-1 mb-8">

            <button

                onClick={() => setRole("admin")}

                className={`
                    py-3
                    rounded-lg
                    transition
                    ${role === "admin"
                        ? "bg-blue-600 text-white"
                        : ""}
                `}

            >

                University

            </button>

            <button

                onClick={() => setRole("student")}

                className={`
                    py-3
                    rounded-lg
                    transition
                    ${role === "student"
                        ? "bg-blue-600 text-white"
                        : ""}
                `}

            >

                Student

            </button>

        </div>

    );

}

export default RoleSelector;