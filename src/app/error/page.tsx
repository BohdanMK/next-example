"use client";
import { useSearchParams } from "next/navigation";

const ErrorPage = () => {
    const searchParams = useSearchParams();
    const message = searchParams.get("message") || "An error occurred";

    return (

            <div className="bg-white p-8 rounded shadow-md text-center">
                <h1 className="text-2xl font-bold mb-4">Error</h1>
                <p className="text-gray-700">{message}</p>
            </div>
      
    );
}

export default ErrorPage;