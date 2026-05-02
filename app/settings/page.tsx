"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { PageHeader } from "@/components/ui/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Building2,
    User,
    Bell,
    Shield,
    CreditCard,
    Globe,
    Palette,
    Database,
    Mail,
    Phone,
    MapPin,
    Save,
    Upload,
} from "lucide-react";

export default function SettingsPage() {
    const [companySettings, setCompanySettings] = useState({
        name: "ABC Trading Pvt. Ltd.",
        pan: "123456789",
        vatNumber: "VAT-123456789",
        address: "Putalisadak, Kathmandu",
        phone: "+977-1-4123456",
        email: "info@abctrading.com.np",
        website: "www.abctrading.com.np",
        fiscalYearStart: "shrawan",
        currency: "NPR",
        dateFormat: "bs",
    });

    const [notifications, setNotifications] = useState({
        emailInvoice: true,
        emailPaymentReminder: true,
        lowStockAlert: true,
        vatFilingReminder: true,
        dailySummary: false,
        weeklySummary: true,
    });

    return (
        <AppLayout>
            <div className="flex flex-col gap-6">
                <PageHeader
                    title="Settings"
                    description="Manage your business settings, preferences, and configurations"
                    children={
                        <Button>
                            <Save className="mr-2 h-4 w-4" />
                            Save All Changes
                        </Button>
                    }
                />

                <Tabs defaultValue="company" className="space-y-4">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 lg:w-auto lg:grid-cols-none lg:flex">
                        <TabsTrigger value="company" className="gap-2">
                            <Building2 className="h-4 w-4" />
                            <span className="hidden sm:inline">Company</span>
                        </TabsTrigger>
                        <TabsTrigger value="users" className="gap-2">
                            <User className="h-4 w-4" />
                            <span className="hidden sm:inline">Users</span>
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="gap-2">
                            <Bell className="h-4 w-4" />
                            <span className="hidden sm:inline">Notifications</span>
                        </TabsTrigger>
                        <TabsTrigger value="billing" className="gap-2">
                            <CreditCard className="h-4 w-4" />
                            <span className="hidden sm:inline">Billing</span>
                        </TabsTrigger>
                        <TabsTrigger value="preferences" className="gap-2">
                            <Palette className="h-4 w-4" />
                            <span className="hidden sm:inline">Preferences</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="company" className="space-y-4">
                        {/* Company Information */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Company Information</CardTitle>
                                <CardDescription>
                                    Basic details about your business
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-20 w-20 items-center justify-center rounded-lg border-2 border-dashed bg-muted">
                                        <Building2 className="h-8 w-8 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <Button variant="outline" size="sm">
                                            <Upload className="mr-2 h-4 w-4" />
                                            Upload Logo
                                        </Button>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            PNG, JPG up to 2MB
                                        </p>
                                    </div>
                                </div>

                                <Separator />

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label htmlFor="companyName">Company Name</Label>
                                        <Input
                                            id="companyName"
                                            value={companySettings.name}
                                            onChange={(e) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    name: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="pan">PAN Number</Label>
                                        <Input
                                            id="pan"
                                            value={companySettings.pan}
                                            onChange={(e) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    pan: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="vatNumber">VAT Registration Number</Label>
                                        <Input
                                            id="vatNumber"
                                            value={companySettings.vatNumber}
                                            onChange={(e) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    vatNumber: e.target.value,
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Phone Number</Label>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="phone"
                                                value={companySettings.phone}
                                                onChange={(e) =>
                                                    setCompanySettings({
                                                        ...companySettings,
                                                        phone: e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email Address</Label>
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                value={companySettings.email}
                                                onChange={(e) =>
                                                    setCompanySettings({
                                                        ...companySettings,
                                                        email: e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="website">Website</Label>
                                        <div className="flex items-center gap-2">
                                            <Globe className="h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="website"
                                                value={companySettings.website}
                                                onChange={(e) =>
                                                    setCompanySettings({
                                                        ...companySettings,
                                                        website: e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="address">Business Address</Label>
                                    <div className="flex items-start gap-2">
                                        <MapPin className="mt-2.5 h-4 w-4 text-muted-foreground" />
                                        <Textarea
                                            id="address"
                                            value={companySettings.address}
                                            onChange={(e) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    address: e.target.value,
                                                })
                                            }
                                            rows={2}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Fiscal Settings */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Fiscal Settings</CardTitle>
                                <CardDescription>
                                    Configure fiscal year and accounting preferences
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div className="space-y-2">
                                        <Label>Fiscal Year Start</Label>
                                        <Select
                                            value={companySettings.fiscalYearStart}
                                            onValueChange={(v) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    fiscalYearStart: v,
                                                })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="shrawan">
                                                    Shrawan (Nepal Standard)
                                                </SelectItem>
                                                <SelectItem value="baisakh">Baisakh</SelectItem>
                                                <SelectItem value="january">January</SelectItem>
                                                <SelectItem value="april">April</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Currency</Label>
                                        <Select
                                            value={companySettings.currency}
                                            onValueChange={(v) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    currency: v,
                                                })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="NPR">NPR (Nepali Rupee)</SelectItem>
                                                <SelectItem value="USD">USD (US Dollar)</SelectItem>
                                                <SelectItem value="INR">INR (Indian Rupee)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Date Format</Label>
                                        <Select
                                            value={companySettings.dateFormat}
                                            onValueChange={(v) =>
                                                setCompanySettings({
                                                    ...companySettings,
                                                    dateFormat: v,
                                                })
                                            }
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="bs">
                                                    Bikram Sambat (BS)
                                                </SelectItem>
                                                <SelectItem value="ad">
                                                    Anno Domini (AD)
                                                </SelectItem>
                                                <SelectItem value="both">Both BS & AD</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="users" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>User Management</CardTitle>
                                <CardDescription>
                                    Manage team members and their permissions
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between rounded-lg border p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                                RA
                                            </div>
                                            <div>
                                                <p className="font-medium">Ram Adhikari</p>
                                                <p className="text-sm text-muted-foreground">
                                                    ram@abctrading.com.np
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                      <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium text-primary">
                        Admin
                      </span>
                                            <Button variant="ghost" size="sm">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                                                ST
                                            </div>
                                            <div>
                                                <p className="font-medium">Sita Thapa</p>
                                                <p className="text-sm text-muted-foreground">
                                                    sita@abctrading.com.np
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                      <span className="rounded-full bg-muted px-2 py-1 text-xs font-medium">
                        Accountant
                      </span>
                                            <Button variant="ghost" size="sm">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between rounded-lg border p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                                                KM
                                            </div>
                                            <div>
                                                <p className="font-medium">Krishna Maharjan</p>
                                                <p className="text-sm text-muted-foreground">
                                                    krishna@abctrading.com.np
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                      <span className="rounded-full bg-muted px-2 py-1 text-xs font-medium">
                        Sales
                      </span>
                                            <Button variant="ghost" size="sm">
                                                Edit
                                            </Button>
                                        </div>
                                    </div>

                                    <Button variant="outline" className="w-full">
                                        <User className="mr-2 h-4 w-4" />
                                        Invite Team Member
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Roles & Permissions</CardTitle>
                                <CardDescription>
                                    Configure access levels for different roles
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Admin</p>
                                            <p className="text-sm text-muted-foreground">
                                                Full access to all features
                                            </p>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            Configure
                                        </Button>
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Accountant</p>
                                            <p className="text-sm text-muted-foreground">
                                                Access to accounts, reports, and tax
                                            </p>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            Configure
                                        </Button>
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Sales</p>
                                            <p className="text-sm text-muted-foreground">
                                                Access to sales, customers, and invoices
                                            </p>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            Configure
                                        </Button>
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Inventory</p>
                                            <p className="text-sm text-muted-foreground">
                                                Access to inventory and purchase
                                            </p>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            Configure
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="notifications" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Email Notifications</CardTitle>
                                <CardDescription>
                                    Configure email alerts and reminders
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Invoice Notifications</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Send email when invoices are created or paid
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.emailInvoice}
                                        onCheckedChange={(v) =>
                                            setNotifications({ ...notifications, emailInvoice: v })
                                        }
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Payment Reminders</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Send automatic payment reminders to customers
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.emailPaymentReminder}
                                        onCheckedChange={(v) =>
                                            setNotifications({
                                                ...notifications,
                                                emailPaymentReminder: v,
                                            })
                                        }
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Low Stock Alerts</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Get notified when inventory is running low
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.lowStockAlert}
                                        onCheckedChange={(v) =>
                                            setNotifications({ ...notifications, lowStockAlert: v })
                                        }
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>VAT Filing Reminders</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Remind before VAT filing deadlines
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.vatFilingReminder}
                                        onCheckedChange={(v) =>
                                            setNotifications({
                                                ...notifications,
                                                vatFilingReminder: v,
                                            })
                                        }
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Summary Reports</CardTitle>
                                <CardDescription>
                                    Automated business summary emails
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Daily Summary</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Receive daily business summary at 8:00 AM
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.dailySummary}
                                        onCheckedChange={(v) =>
                                            setNotifications({ ...notifications, dailySummary: v })
                                        }
                                    />
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Weekly Summary</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Receive weekly summary every Saturday
                                        </p>
                                    </div>
                                    <Switch
                                        checked={notifications.weeklySummary}
                                        onCheckedChange={(v) =>
                                            setNotifications({ ...notifications, weeklySummary: v })
                                        }
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="billing" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Current Plan</CardTitle>
                                <CardDescription>
                                    Your subscription and billing details
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-lg border bg-primary/5 p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold">Professional Plan</h3>
                                            <p className="text-sm text-muted-foreground">
                                                NPR 2,500/month
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-600">
                      Active
                    </span>
                                    </div>
                                    <Separator className="my-4" />
                                    <div className="grid gap-2 text-sm">
                                        <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Users Included
                      </span>
                                            <span>5 users</span>
                                        </div>
                                        <div className="flex justify-between">
                      <span className="text-muted-foreground">
                        Invoices/Month
                      </span>
                                            <span>Unlimited</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Storage</span>
                                            <span>10 GB</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Next Billing</span>
                                            <span>25 Ashwin 2081</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                    <Button variant="outline">Change Plan</Button>
                                    <Button variant="outline">Billing History</Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Payment Method</CardTitle>
                                <CardDescription>
                                    Manage your payment options
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between rounded-lg border p-4">
                                    <div className="flex items-center gap-3">
                                        <CreditCard className="h-8 w-8" />
                                        <div>
                                            <p className="font-medium">eSewa Wallet</p>
                                            <p className="text-sm text-muted-foreground">
                                                Connected: 98XXXXXXX2
                                            </p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm">
                                        Change
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="preferences" className="space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Display Preferences</CardTitle>
                                <CardDescription>
                                    Customize how Hisabkitab looks and feels
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>Theme</Label>
                                        <Select defaultValue="light">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="light">Light</SelectItem>
                                                <SelectItem value="dark">Dark</SelectItem>
                                                <SelectItem value="system">System</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Language</Label>
                                        <Select defaultValue="en">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="en">English</SelectItem>
                                                <SelectItem value="ne">Nepali (नेपाली)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <Label>Number Format</Label>
                                        <Select defaultValue="nepal">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="nepal">
                                                    Nepali (12,34,567.89)
                                                </SelectItem>
                                                <SelectItem value="international">
                                                    International (1,234,567.89)
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Default Dashboard</Label>
                                        <Select defaultValue="overview">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="overview">Overview</SelectItem>
                                                <SelectItem value="sales">Sales Dashboard</SelectItem>
                                                <SelectItem value="accounts">
                                                    Accounts Dashboard
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Data & Privacy</CardTitle>
                                <CardDescription>
                                    Manage your data and privacy settings
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Two-Factor Authentication</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Add extra security to your account
                                        </p>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Shield className="mr-2 h-4 w-4" />
                                        Enable
                                    </Button>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="space-y-0.5">
                                        <Label>Export Data</Label>
                                        <p className="text-sm text-muted-foreground">
                                            Download all your business data
                                        </p>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Database className="mr-2 h-4 w-4" />
                                        Export
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}
