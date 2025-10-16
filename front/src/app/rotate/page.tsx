"use client";

import { useThe } from "@/component/UseTheme";

const page = () => {
  const ttt = useThe();
  console.log(ttt.colors.primary);

  return (
    <div className="m-20">
      <h3>jio</h3>
      <img
        src="https://picsum.photos/200"
        alt="jio"
        className="origin-top-left hover:rotate-8"
      />
      <div className="mt-5 flex flex-col gap-3">
        <label>
          <input type="checkbox" />
          Browser default
        </label>
        <label>
          <input className="accent-emerald-500" type="checkbox" />
          Customized
        </label>
        <span className="relative flex size-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
        </span>
      </div>
      <span className="size-3 relative flex  mt-3">
        <span className="bg-green-400/75 inline-flex absolute h-full rounded-full w-full animate-ping"></span>
        <span className="rounded-full bg-green-500 size-3 relative inline-flex"></span>
      </span>

      <div className="flex justify-center mt-10">
        <span className="relative inline-flex size-20">
          {/* Overlay text */}
          <span className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 transition-opacity duration-300 hover:opacity-100 rounded-full">
            jio the rotate and hover to show balance phase
          </span>

          {/* Image that rotates on hover */}
          <span className="rounded-full overflow-hidden size-20 relative origin-top-left transition-transform duration-300 hover:rotate-12">
            <img
              src="https://picsum.photos/200"
              alt="fr"
              className="w-full h-full object-cover"
            />
          </span>
        </span>
      </div>

      <div className="flex justify-center mt-20">
        {/* Parent group */}
        <div className="relative group w-40 h-40">
          {/* Rotating image */}
          <img
            src="https://picsum.photos/200"
            alt="fr"
            className="w-full h-full  object-cover transition-transform duration-500 group-hover:rotate-12"
          />

          {/* Text overlay at top-right outside the image */}
          <div className="absolute -top-5 -right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/50 text-white px-3 py-1 rounded">
            Balance Phase
          </div>
        </div>
      </div>
      <div>
        <h4 style={{ color: ttt.colors.primary }}>Hello CONTEXT</h4>
        <h4 style={{ color: ttt.colors.secoundary }}>Hello CONTEXT</h4>
      </div>
    </div>
  );
};

export default page;
