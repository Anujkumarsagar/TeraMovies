import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

const plans = [
  {
    name: "Basic Plan",
    price: "$9.99",
    description: "A basic plan for casual streamers",
    features: ["Access to basic content library", "Watch on one device", "Standard video quality", "Limited downloads"],
  },
  {
    name: "Standard Plan",
    price: "$12.99",
    description: "Perfect for regular streamers who want more",
    features: ["Access to expanded content library", "Watch on two devices", "HD video quality", "Unlimited downloads"],
  },
  {
    name: "Premium Plan",
    price: "$14.99",
    description: "The ultimate streaming experience",
    features: ["Access to complete content library", "Watch on four devices", "Ultra HD quality", "Offline viewing"],
  },
]

export default function PricingSection() {
  return (
    <section className="py-24">
      <div className="container px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-center mb-12">Choose the plan that&apos;s right for you</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.name} className="bg-card/50 backdrop-blur-sm border-muted">
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-3xl font-bold">{plan.price}<span className="text-sm font-normal">/month</span></p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <ul className="space-y-2">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <svg
                        className=" h-4 w-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className=" bottom-0 w-full bg-[#E50914] rounded-xl p-5 ">Start Free Trial</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
