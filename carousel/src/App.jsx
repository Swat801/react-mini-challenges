import { useState, useEffect } from "react";

function App() {
    const [current, setCurrent] = useState(0);
    const [infiniteScroll, setInfiniteScroll] = useState(false);
    const [autoplay, setAutoplay] = useState({
        status: false,
        interval: 4,
    });

    const urls = [
        "https://sadanandpai.github.io/frontend-mini-challenges/javascript/assets/1-6Q-Ljgvj.jpg",
        "https://sadanandpai.github.io/frontend-mini-challenges/javascript/assets/2-ts1ERVp4.jpg",
        "https://sadanandpai.github.io/frontend-mini-challenges/javascript/assets/3-BKsjAI35.jpg",
        "https://sadanandpai.github.io/frontend-mini-challenges/javascript/assets/4-jBKFNbbR.jpg",
        "https://sadanandpai.github.io/frontend-mini-challenges/javascript/assets/5-BdOPS-VD.jpg",
    ];

    const handlePrevious = () => {
        setCurrent((prev) => {
            if (prev === 0 && infiniteScroll) return urls.length - 1;
            else if (prev === 0 && !infiniteScroll) return prev;
            else return prev - 1;
        });
    };

    const handleNext = () => {
        setCurrent((prev) => {
            if (prev === urls.length - 1 && infiniteScroll) {
                return 0;
            } else if (prev === urls.length - 1 && !infiniteScroll) {
                return prev;
            } else {
                return prev + 1;
            }
        });
    };

    useEffect(() => {
        let timer;
        if (autoplay.status) {
            timer = setInterval(() => handleNext(), autoplay.interval * 1000);
        }
        return () => clearInterval(timer);
    }, [autoplay, infiniteScroll]);

    return (
        <>
            <header className="text-center py-4 shadow-md">
                <h1 className="text-3xl font-bold">Carousel</h1>
            </header>

            <main className="flex flex-col justify-center items-center gap-y-2.5 mt-8">
                <div className="flex gap-x-5 items-center">
                    <button
                        onClick={handlePrevious}
                        disabled={current === 0 && !infiniteScroll}
                        className="text-xl font-bold px-2 border rounded-full w-10 h-10 leading-none transition enabled:active:scale-110 disabled:opacity-50 disabled:cursor-not-allowed "
                    >
                        {"<"}
                    </button>

                    <img src={urls[current]} alt={`Cat Image ${current + 1}`} className="w-50 h-50 rounded-4xl" />
                    <button
                        onClick={handleNext}
                        disabled={current === urls.length - 1 && !infiniteScroll}
                        className="text-xl font-bold px-2 border rounded-full w-10 h-10 leading-none transition enabled:active:scale-110 disabled:opacity-50 disabled:cursor-not-allowed "
                    >
                        {">"}
                    </button>
                </div>

                <div className="flex gap-x-2">
                    {urls.map((_, idx) => (
                        <div id={idx} className={`w-3 h-3 rounded-full ${idx === current ? "bg-blue-500" : "bg-gray-300"}`}></div>
                    ))}
                </div>

                <div className="flex flex-col items-center gap-2">
                    <div className="space-x-2">
                        <label htmlFor="cbs">Infinite Scroll</label>
                        <input type="checkbox" id="cbs" checked={infiniteScroll} onChange={(e) => setInfiniteScroll((prev) => !prev)} />
                    </div>

                    <div className="space-x-2">
                        <label htmlFor="cba">Autoplay</label>
                        <input type="checkbox" id="cba" checked={autoplay.status} onChange={(e) => setAutoplay((prev) => ({ ...prev, status: e.target.checked }))} />
                    </div>

                    <div className="space-x-2">
                        <label htmlFor="">Autoplay Interval</label>
                        <input type="range" min={2} max={8} value={autoplay.interval} onChange={(e) => setAutoplay((prev) => ({ ...prev, interval: Number(e.target.value) }))} />
                    </div>
                </div>
            </main>
        </>
    );
}

export default App;
