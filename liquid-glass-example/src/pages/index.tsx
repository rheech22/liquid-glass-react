import { Geist } from "next/font/google";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} p-12 flex flex-col gap-12 items-center`}
    >
      <div className="fixed top-0 left-0 w-full h-full p-12">
        <LiquidGlassWrapper>
          <RealContent>
            <div className="flex items-center w-full">
              <h1 className="text-4xl font-bold text-neutral-400 mr-auto">
                conerstone
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-neutral-400">
                  blog
                </span>
                <span className="text-2xl font-bold text-neutral-400">
                  note
                </span>
              </div>
            </div>
          </RealContent>
        </LiquidGlassWrapper>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full max-w-4xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <LiquidGlassWrapper>
          <RealContent>
            <Image
              src="/nodes.png"
              alt="blog-1"
              className="rounded-t-3xl"
              width={1024}
              height={576}
            />
            <h1 className="text-4xl font-bold text-neutral-400 px-3">
              Liquid glass
            </h1>
            <p className="text-lg text-neutral-100 p-3">
              This effect uses an SVG filter to distort the background, creating
              a liquid-like appearance. It works best with a detailed image
              background.
            </p>
          </RealContent>
        </LiquidGlassWrapper>
        <LiquidGlassWrapper>
          <RealContent>
            <Image
              src="/tree.png"
              alt="blog-1"
              className="rounded-t-3xl"
              width={1024}
              height={576}
            />
            <h1 className="text-4xl font-bold text-neutral-800 px-3">
              Liquid glass
            </h1>
            <p className="text-lg text-neutral-900 p-3">
              This effect uses an SVG filter to distort the background, creating
              a liquid-like appearance. It works best with a detailed image
              background.
            </p>
          </RealContent>
        </LiquidGlassWrapper>
        <LiquidGlassWrapper>
          <RealContent>
            <Image
              src="/nodes2.png"
              alt="blog-1"
              className="rounded-t-3xl"
              width={1024}
              height={576}
            />
            <h1 className="text-4xl font-bold text-neutral-400 px-3">
              Liquid glass
            </h1>
            <p className="text-lg text-neutral-100 p-3">
              This effect uses an SVG filter to distort the background, creating
              a liquid-like appearance. It works best with a detailed image
              background.
            </p>
          </RealContent>
        </LiquidGlassWrapper>
        <LiquidGlassWrapper>
          <RealContent>
            <Image
              src="/nodes.png"
              alt="blog-1"
              className="rounded-t-3xl"
              width={1024}
              height={576}
            />
            <h1 className="text-4xl font-bold text-neutral-400 px-3">
              Liquid glass
            </h1>
            <p className="text-lg text-neutral-100 p-3">
              This effect uses an SVG filter to distort the background, creating
              a liquid-like appearance. It works best with a detailed image
              background.
            </p>
          </RealContent>
        </LiquidGlassWrapper>
        <LiquidGlassWrapper>
          <RealContent>
            <Image
              src="/tree.png"
              alt="blog-1"
              className="rounded-t-3xl"
              width={1024}
              height={576}
            />
            <h1 className="text-4xl font-bold text-neutral-800 px-3">
              Liquid glass
            </h1>
            <p className="text-lg text-neutral-900 p-3">
              This effect uses an SVG filter to distort the background, creating
              a liquid-like appearance. It works best with a detailed image
              background.
            </p>
          </RealContent>
        </LiquidGlassWrapper>
      </div>
    </div>
  );
}

const LiquidGlassWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <div className="relative flex shadow-[0_6px_6px_rgba(0,0,0,0.2),_0_0_20px_rgba(0,0,0,0.1)] overflow-hidden rounded-3xl w-full">
        <LiquidGlassEffect />
        <LiquidGlassTint />
        <LiquidGlassShine />
        <LiquidGlassContent>{children}</LiquidGlassContent>
      </div>
      <svg style={{ display: "none" }}>
        <filter
          id="glass-distortion"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          filterUnits="objectBoundingBox"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.01 0.01"
            numOctaves="0.1"
            seed="5"
            result="turbulence"
          />

          <feComponentTransfer in="turbulence" result="mapped">
            <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
            <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
            <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
          </feComponentTransfer>

          <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />

          <feSpecularLighting
            in="softMap"
            surfaceScale="5"
            specularConstant="1"
            specularExponent="100"
            lighting-color="white"
            result="specLight"
          >
            <fePointLight x="-200" y="-200" z="300" />
          </feSpecularLighting>

          <feComposite
            in="specLight"
            operator="arithmetic"
            k1="0"
            k2="1"
            k3="1"
            k4="0"
            result="litImage"
          />

          <feDisplacementMap
            in="SourceGraphic"
            in2="softMap"
            scale="150"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  );
};

const LiquidGlassEffect = () => {
  return (
    <div className="absolute z-0 inset-0 backdrop-blur-[20px] [filter:url(#glass-distortion)] overflow-hidden"></div>
  );
};

const LiquidGlassTint = () => {
  return (
    <div className="absolute z-1 inset-0 background-[rgba(255,255,255,0.5)]"></div>
  );
};

const LiquidGlassShine = () => {
  return (
    <div className="absolute z-2 inset-0 shadow-[inset_1px_1px_1px_0_rgba(255,255,255,0.5),_inset_-1px_-1px_1px_1px_rgba(255,255,255,0.5)] overflow-hidden rounded-3xl"></div>
  );
};

const LiquidGlassContent = ({ children }: { children: React.ReactNode }) => {
  return <div className="z-3 w-full">{children}</div>;
};

const RealContent = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col items-start justify-center gap-4 rounded-3xl">
      {children}
    </div>
  );
};
