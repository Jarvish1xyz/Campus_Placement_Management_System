function PageHeader({

    title,

    subtitle,

    rightSection,

}) {

    return (

        <div
            className="
                flex
                justify-between
                items-center
                mb-6
            "
        >

            <div>

                <h1
                    className="
                        text-3xl
                        font-bold
                        text-slate-800
                    "
                >
                    {title}
                </h1>

                <p className="text-slate-500 mt-1">

                    {subtitle}

                </p>

            </div>

            {rightSection}

        </div>

    );

}

export default PageHeader;