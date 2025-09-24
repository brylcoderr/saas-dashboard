"use client"

import { useState } from "react"
import { CreditCard, Download, DollarSign, Calendar, TrendingUp, AlertCircle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { DashboardLayout } from "@/components/dashboard-layout"

const billingData = {
  currentPlan: "Pro",
  monthlySpend: 299,
  nextBilling: "2024-02-15",
  usage: {
    users: { current: 45, limit: 100 },
    storage: { current: 2.4, limit: 10 },
    apiCalls: { current: 8500, limit: 10000 },
  },
}

const invoices = [
  {
    id: "INV-001",
    date: "2024-01-15",
    amount: 299,
    status: "paid",
    description: "Pro Plan - January 2024",
  },
  {
    id: "INV-002",
    date: "2023-12-15",
    amount: 299,
    status: "paid",
    description: "Pro Plan - December 2023",
  },
  {
    id: "INV-003",
    date: "2023-11-15",
    amount: 199,
    status: "paid",
    description: "Starter Plan - November 2023",
  },
  {
    id: "INV-004",
    date: "2023-10-15",
    amount: 199,
    status: "overdue",
    description: "Starter Plan - October 2023",
  },
]

const plans = [
  {
    name: "Starter",
    price: 199,
    features: ["Up to 25 users", "5GB storage", "5,000 API calls", "Email support"],
    current: false,
  },
  {
    name: "Pro",
    price: 299,
    features: ["Up to 100 users", "10GB storage", "10,000 API calls", "Priority support"],
    current: true,
  },
  {
    name: "Enterprise",
    price: 599,
    features: ["Unlimited users", "100GB storage", "Unlimited API calls", "24/7 phone support"],
    current: false,
  },
]

export default function Billing() {
  const [isUpgradeDialogOpen, setIsUpgradeDialogOpen] = useState(false)
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "default"
      case "pending":
        return "secondary"
      case "overdue":
        return "destructive"
      default:
        return "outline"
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Billing</h1>
            <p className="text-muted-foreground">Manage your subscription and billing information.</p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Update Payment
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Update Payment Method</DialogTitle>
                  <DialogDescription>Update your payment information for future billing cycles.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="card-number" className="text-right">
                      Card Number
                    </Label>
                    <Input id="card-number" placeholder="1234 5678 9012 3456" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="expiry" className="text-right">
                      Expiry
                    </Label>
                    <Input id="expiry" placeholder="MM/YY" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="cvv" className="text-right">
                      CVV
                    </Label>
                    <Input id="cvv" placeholder="123" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      Name on Card
                    </Label>
                    <Input id="name" placeholder="John Doe" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" onClick={() => setIsPaymentDialogOpen(false)}>
                    Update Payment Method
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={isUpgradeDialogOpen} onOpenChange={setIsUpgradeDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Upgrade Plan
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Choose Your Plan</DialogTitle>
                  <DialogDescription>Select the plan that best fits your needs.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  {plans.map((plan) => (
                    <Card
                      key={plan.name}
                      className={`cursor-pointer transition-all ${plan.current ? "ring-2 ring-primary" : "hover:shadow-md"}`}
                    >
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2">
                              {plan.name}
                              {plan.current && <Badge>Current</Badge>}
                            </CardTitle>
                            <CardDescription className="text-2xl font-bold">${plan.price}/month</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 text-sm">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-primary rounded-full" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <DialogFooter>
                  <Button onClick={() => setIsUpgradeDialogOpen(false)}>Confirm Upgrade</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Current Plan Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{billingData.currentPlan}</div>
              <p className="text-xs text-muted-foreground">${billingData.monthlySpend}/month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Spend</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${billingData.monthlySpend}</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">-5%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Next Billing</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{billingData.nextBilling}</div>
              <p className="text-xs text-muted-foreground">Auto-renewal enabled</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Payment Status</CardTitle>
              <AlertCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Active</div>
              <p className="text-xs text-muted-foreground">All payments up to date</p>
            </CardContent>
          </Card>
        </div>

        {/* Usage Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Usage Overview</CardTitle>
            <CardDescription>Current usage for your {billingData.currentPlan} plan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>
                  Users ({billingData.usage.users.current}/{billingData.usage.users.limit})
                </span>
                <span>{((billingData.usage.users.current / billingData.usage.users.limit) * 100).toFixed(0)}%</span>
              </div>
              <Progress
                value={(billingData.usage.users.current / billingData.usage.users.limit) * 100}
                className="h-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>
                  Storage ({billingData.usage.storage.current}GB/{billingData.usage.storage.limit}GB)
                </span>
                <span>{((billingData.usage.storage.current / billingData.usage.storage.limit) * 100).toFixed(0)}%</span>
              </div>
              <Progress
                value={(billingData.usage.storage.current / billingData.usage.storage.limit) * 100}
                className="h-2"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>
                  API Calls ({billingData.usage.apiCalls.current.toLocaleString()}/
                  {billingData.usage.apiCalls.limit.toLocaleString()})
                </span>
                <span>
                  {((billingData.usage.apiCalls.current / billingData.usage.apiCalls.limit) * 100).toFixed(0)}%
                </span>
              </div>
              <Progress
                value={(billingData.usage.apiCalls.current / billingData.usage.apiCalls.limit) * 100}
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Tabs defaultValue="invoices" className="space-y-4">
          <TabsList>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="plans">Plans</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Invoice History</CardTitle>
                  <CardDescription>Your recent billing history and invoices</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export All
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                          <CreditCard className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="font-medium">{invoice.description}</h3>
                          <p className="text-sm text-muted-foreground">Invoice #{invoice.id}</p>
                          <Badge variant={getStatusColor(invoice.status)} className="mt-1">
                            {invoice.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="font-medium">${invoice.amount}</p>
                          <p className="text-sm text-muted-foreground">{invoice.date}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="plans">
            <div className="grid gap-4 md:grid-cols-3">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`transition-all ${plan.current ? "ring-2 ring-primary" : "hover:shadow-md"}`}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center gap-2">
                        {plan.name}
                        {plan.current && <Badge>Current</Badge>}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-3xl font-bold">
                      ${plan.price}
                      <span className="text-sm font-normal text-muted-foreground">/month</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2 text-sm">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="w-full" variant={plan.current ? "outline" : "default"} disabled={plan.current}>
                      {plan.current ? "Current Plan" : "Upgrade"}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
