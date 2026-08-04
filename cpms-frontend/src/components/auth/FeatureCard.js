function FeatureCard({

    icon,

    title,

    description,

}) {

    return (

        <div className="bg-white rounded-3xl shadow-sm p-8 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">

            <div className="mb-5">

                {icon}

            </div>

            <h3 className="font-bold text-2xl mb-4">

                {title}

            </h3>

            <p className="text-slate-600 leading-7">

                {description}

            </p>

        </div>

    );

}

export default FeatureCard;