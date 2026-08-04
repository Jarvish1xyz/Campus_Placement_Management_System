function PrimaryButton({

    children,

    onClick,

}) {

    return (

        <button

            onClick={onClick}

            className="
                px-5
                py-2.5
                rounded-xl
                bg-blue-600
                text-white
                font-medium
                hover:bg-blue-700
                transition
            "

        >

            {children}

        </button>

    );

}

export default PrimaryButton;