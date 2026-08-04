import LandingNavbar from "../../components/auth/LandingNavbar";
import HeroSection from "../../components/auth/HeroSection";
import FeaturesSection from "../../components/auth/FeaturesSection";
import StatsSection from "../../components/auth/StatsSection";
import HowItWorksSection from "../../components/auth/HowItWorksSection";
import LandingFooter from "../../components/auth/LandingFooter";

function LandingPage() {
    return (
        <div className="bg-slate-50 min-h-screen">

            <LandingNavbar />

            <HeroSection />

            <FeaturesSection />

            <StatsSection />

            <HowItWorksSection />

            <LandingFooter />

        </div>
    );
}

export default LandingPage;