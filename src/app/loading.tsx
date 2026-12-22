
export default function Loading() {
    return (
        <main className="min-h-screen bg-[#f4f0bb] flex items-center justify-center">
            <div className="flex flex-col items-center gap-5">

                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-[#226f54]/20"></div>

                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#da2c38] border-r-[#226f54] animate-spin"></div>
                </div>

                <p className="text-lg font-semibold text-[#226f54] tracking-wide">
                    Loading...
                </p>

                <span className="text-3xl">❄️</span>

            </div>
        </main>
    );
}