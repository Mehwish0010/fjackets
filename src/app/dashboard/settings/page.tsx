import { Store, Mail, DollarSign, Clock } from "lucide-react";

export default function AdminSettingsPage() {
  const storeInfo = [
    {
      label: "Store Name",
      value: "Letover",
      icon: Store,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Contact Email",
      value: "support@letover.com",
      icon: Mail,
      iconColor: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      label: "Currency",
      value: "USD ($)",
      icon: DollarSign,
      iconColor: "text-yellow-600",
      bgColor: "bg-yellow-100",
    },
    {
      label: "Timezone",
      value: "America/New_York (EST)",
      icon: Clock,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Admin Settings</h1>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Store Information</h2>
          <p className="text-sm text-gray-500 mt-1">Current store configuration</p>
        </div>
        <div className="divide-y divide-gray-100">
          {storeInfo.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-4 px-6 py-4">
                <div className={`rounded-lg p-2 ${item.bgColor} ${item.iconColor}`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{item.label}</p>
                  <p className="text-base font-semibold text-gray-900">{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
