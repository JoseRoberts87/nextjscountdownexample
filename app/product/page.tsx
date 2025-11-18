export default function Product() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="max-w-6xl w-full">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image Section */}
          <div className="flex items-center justify-center">
            <div className="w-full aspect-square bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl flex items-center justify-center text-white text-6xl font-bold shadow-2xl">
              ZenPod
            </div>
          </div>

          {/* Product Info Section */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl font-bold mb-4">ZenPod Pro</h1>
            <p className="text-2xl text-gray-600 dark:text-gray-400 mb-6">
              The Future of Wireless Audio
            </p>

            <div className="text-4xl font-bold mb-8 text-blue-600">$299.99</div>

            <p className="text-lg mb-6">
              Experience audio like never before with the ZenPod Pro. Featuring advanced
              noise cancellation, 40-hour battery life, and premium sound quality that
              adapts to your environment.
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-semibold py-4 px-8 rounded-lg transition-colors mb-8">
              Add to Cart
            </button>

            <div className="border-t border-gray-300 dark:border-gray-700 pt-8">
              <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Active Noise Cancellation with Adaptive EQ</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>40-Hour Battery Life (30 hours with ANC)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Premium Memory Foam Ear Cushions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Bluetooth 5.3 with Multi-Device Pairing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Hi-Res Audio Certified (24-bit/96kHz)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Foldable Design with Premium Carrying Case</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 p-4 bg-green-100 dark:bg-green-900 rounded-lg">
              <p className="font-semibold text-green-800 dark:text-green-200">
                Free shipping on orders over $200 • 30-day return policy
              </p>
            </div>
          </div>
        </div>

        {/* Specifications Section */}
        <div className="mt-16 border-t border-gray-300 dark:border-gray-700 pt-12">
          <h2 className="text-3xl font-bold mb-8">Technical Specifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <span className="font-semibold">Driver Size:</span> 40mm Dynamic Drivers
              </div>
              <div>
                <span className="font-semibold">Frequency Response:</span> 20Hz - 40kHz
              </div>
              <div>
                <span className="font-semibold">Impedance:</span> 32 Ohms
              </div>
              <div>
                <span className="font-semibold">Weight:</span> 250g
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <span className="font-semibold">Connectivity:</span> Bluetooth 5.3, USB-C, 3.5mm
              </div>
              <div>
                <span className="font-semibold">Charging Time:</span> 2 hours (USB-C Fast Charge)
              </div>
              <div>
                <span className="font-semibold">Microphones:</span> 4 Built-in Mics for Calls
              </div>
              <div>
                <span className="font-semibold">Colors:</span> Midnight Black, Arctic White, Ocean Blue
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
