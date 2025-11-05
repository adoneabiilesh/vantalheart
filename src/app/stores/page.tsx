import Image from 'next/image';

export default function StoresPage() {
  const stores = [
    {
      name: 'MADRID FLAGSHIP',
      address: 'Calle Gran Vía, 123\n28013 Madrid, Spain',
      phone: '+34 91 123 4567',
      hours: 'Mon-Sat: 10:00-20:00\nSun: 11:00-19:00',
      image: '/stores/madrid.jpg'
    },
    {
      name: 'BARCELONA STORE',
      address: 'Passeig de Gràcia, 456\n08008 Barcelona, Spain',
      phone: '+34 93 123 4567',
      hours: 'Mon-Sat: 10:00-20:00\nSun: 11:00-19:00',
      image: '/stores/barcelona.jpg'
    },
    {
      name: 'LONDON POP-UP',
      address: 'Carnaby Street, 789\nW1F 9QH London, UK',
      phone: '+44 20 1234 5678',
      hours: 'Mon-Sat: 10:00-20:00\nSun: 11:00-18:00',
      image: '/stores/london.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold font-secondary">STORES</h1>
          <p className="text-gray-600 mt-2">Visit us in person at our physical locations</p>
        </div>
      </div>

      {/* Stores Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stores.map((store) => (
            <div key={store.name} className="bg-white border border-gray-200 overflow-hidden">
              <div className="aspect-video bg-gray-100">
                <Image
                  src={store.image || '/placeholder-store.jpg'}
                  alt={store.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{store.name}</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="whitespace-pre-line">{store.address}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <p>{store.phone}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Hours</p>
                    <p className="whitespace-pre-line">{store.hours}</p>
                  </div>
                </div>
                <button className="w-full mt-6 bg-black text-white py-3 px-4 text-sm font-medium hover:bg-gray-800 transition-colors">
                  GET DIRECTIONS
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold font-secondary text-center mb-8">FIND US ON THE MAP</h2>
          <div className="bg-gray-200 h-96 rounded flex items-center justify-center">
            <p className="text-gray-500">Interactive map would go here</p>
          </div>
        </div>
      </div>
    </div>
  );
}

