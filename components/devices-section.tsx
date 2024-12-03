import { Smartphone, Tablet, Tv, Laptop, Gamepad, Headphones } from 'lucide-react'
import { Card, CardContent } from "@/components/ui/card"

const devices = [
  {
    icon: Smartphone,
    title: "Smartphones",
    description: "StreamVibe is optimized for both Android and iOS smartphones. Download our app from the Google Play Store or the Apple App Store",
  },
  {
    icon: Tablet,
    title: "Tablet",
    description: "StreamVibe is optimized for both Android and iOS tablets. Download our app from the Google Play Store or the Apple App Store",
  },
  {
    icon: Tv,
    title: "Smart TV",
    description: "StreamVibe is optimized for Smart TVs. Download our app from your TV's app store",
  },
  {
    icon: Laptop,
    title: "Laptops",
    description: "StreamVibe is available on web browsers for all laptops and desktops",
  },
  {
    icon: Gamepad,
    title: "Gaming Consoles",
    description: "StreamVibe is available on PlayStation and Xbox gaming consoles",
  },
  {
    icon: Headphones,
    title: "VR Headsets",
    description: "StreamVibe is optimized for popular VR headsets for an immersive viewing experience",
  },
]

export default function DevicesSection() {
  return (
    <section className="py-24">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-12">We Provide you streaming experience across various devices.</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((device) => (
            <Card key={device.title} className="bg-card/50 backdrop-blur-sm border-muted">
              <CardContent className="p-6">
                <device.icon className="h-12 w-12 mb-4 text-red-600" />
                <h3 className="text-lg font-semibold mb-2">{device.title}</h3>
                <p className="text-sm text-muted-foreground">{device.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

