"use client";

import { motion } from "framer-motion";
import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  Database,
  Mail,
  Key,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your account and application preferences.
          </p>
        </div>

        <Tabs defaultValue="profile">
          <TabsList className="rounded-xl">
            <TabsTrigger value="profile" className="rounded-lg text-xs">
              <User className="w-3.5 h-3.5 mr-1.5" /> Profile
            </TabsTrigger>
            <TabsTrigger value="notifications" className="rounded-lg text-xs">
              <Bell className="w-3.5 h-3.5 mr-1.5" /> Notifications
            </TabsTrigger>
            <TabsTrigger value="appearance" className="rounded-lg text-xs">
              <Palette className="w-3.5 h-3.5 mr-1.5" /> Appearance
            </TabsTrigger>
            <TabsTrigger value="security" className="rounded-lg text-xs">
              <Shield className="w-3.5 h-3.5 mr-1.5" /> Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6 space-y-6">
            <Card className="border-border/50 py-0 gap-0">
              <CardHeader className="pt-5 px-5 pb-4">
                <CardTitle className="text-sm font-semibold">Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5 space-y-5">
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary text-lg font-bold">JD</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm" className="rounded-xl text-xs">Change Photo</Button>
                    <p className="text-[10px] text-muted-foreground mt-1">JPG, PNG or GIF. Max 5MB.</p>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-xs">First Name</Label>
                    <Input id="firstName" defaultValue="John" className="rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-xs">Last Name</Label>
                    <Input id="lastName" defaultValue="Doe" className="rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-xs">Email</Label>
                  <Input id="email" type="email" defaultValue="john.doe@buildtrack.com" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role" className="text-xs">Role</Label>
                  <Input id="role" defaultValue="Project Manager" className="rounded-xl" disabled />
                </div>
                <Button className="rounded-xl">Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="mt-6 space-y-6">
            <Card className="border-border/50 py-0 gap-0">
              <CardHeader className="pt-5 px-5 pb-4">
                <CardTitle className="text-sm font-semibold">Notification Preferences</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5 space-y-4">
                {[
                  { label: "Room Progress Updates", description: "Get notified when room progress changes", default: true },
                  { label: "Worker Check-ins", description: "Alerts when workers check in or out", default: true },
                  { label: "Inspection Schedules", description: "Reminders for upcoming inspections", default: true },
                  { label: "Material Deliveries", description: "Notifications for material arrivals", default: false },
                  { label: "Client Messages", description: "Alert when clients send messages", default: true },
                  { label: "Delay Warnings", description: "Critical alerts for project delays", default: true },
                ].map((pref) => (
                  <div key={pref.label} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium">{pref.label}</p>
                      <p className="text-xs text-muted-foreground">{pref.description}</p>
                    </div>
                    <Switch defaultChecked={pref.default} />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="appearance" className="mt-6 space-y-6">
            <Card className="border-border/50 py-0 gap-0">
              <CardHeader className="pt-5 px-5 pb-4">
                <CardTitle className="text-sm font-semibold">Theme</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {["Light", "Dark", "System"].map((theme) => (
                    <button
                      key={theme}
                      className="rounded-xl border-2 border-border hover:border-primary p-4 text-center transition-colors"
                    >
                      <div className={`w-full h-12 rounded-lg mb-2 ${theme === "Dark" ? "bg-slate-800" : theme === "System" ? "bg-gradient-to-r from-white to-slate-800" : "bg-white border"}`} />
                      <span className="text-xs font-medium">{theme}</span>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="mt-6 space-y-6">
            <Card className="border-border/50 py-0 gap-0">
              <CardHeader className="pt-5 px-5 pb-4">
                <CardTitle className="text-sm font-semibold">Change Password</CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current" className="text-xs">Current Password</Label>
                  <Input id="current" type="password" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new" className="text-xs">New Password</Label>
                  <Input id="new" type="password" className="rounded-xl" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm" className="text-xs">Confirm New Password</Label>
                  <Input id="confirm" type="password" className="rounded-xl" />
                </div>
                <Button className="rounded-xl">Update Password</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
