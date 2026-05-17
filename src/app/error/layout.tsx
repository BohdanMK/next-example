import PrivateHeader from "@/components/UI/header";
import PrivateFooter from "@/components/UI/footer";
import PageTitle from "@/components/UI/page-title";

const PrivateLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex flex-col min-h-screen">

            <PrivateHeader />
            <div className="flex-1">
                 <div className="bg-gray-100 py-4 text-center border-t-2">
                        <PageTitle />
                 </div>

                <div className="p-4  rounded-lg flex-1">
                    {children}
                </div>
            </div>
            <PrivateFooter />
        </div>
    );
}

export default PrivateLayout;