import React, { createContext, useContext, useEffect, useState } from "react";
import { Download, Smartphone, Share, PlusSquare, MoreVertical, CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import iedcLogo from "@assets/IEDC_Logo_1753773593525.png";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

interface InstallAppContextValue {
  canPromptInstall: boolean;
  isStandalone: boolean;
  isIOS: boolean;
  triggerInstall: () => Promise<void>;
}

const InstallAppContext = createContext<InstallAppContextValue>({
  canPromptInstall: false,
  isStandalone: false,
  isIOS: false,
  triggerInstall: async () => {},
});

function detectIOS(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  const isIPhoneOrIPad = /iPad|iPhone|iPod/.test(ua);
  const isIPadOSDesktopUA =
    navigator.platform === "MacIntel" && typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1;
  return isIPhoneOrIPad || isIPadOSDesktopUA;
}

function detectStandalone(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function InstallAppProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(() => detectStandalone());
  const [guideOpen, setGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"ios" | "android">(() =>
    detectIOS() ? "ios" : "android"
  );
  const isIOS = detectIOS();

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setGuideOpen(false);
      toast({
        title: "App Installed",
        description: "IEDC ECE has been added to your home screen.",
      });
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    const handleDisplayChange = () => setIsStandalone(detectStandalone());
    mediaQuery.addEventListener?.("change", handleDisplayChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
      mediaQuery.removeEventListener?.("change", handleDisplayChange);
    };
  }, [toast]);

  const triggerInstall = async () => {
    if (isStandalone) {
      toast({
        title: "Already Installed",
        description: "You are already running the IEDC ECE app from your home screen.",
      });
      return;
    }

    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === "accepted") {
          setDeferredPrompt(null);
          toast({
            title: "Installing IEDC ECE",
            description: "The app shortcut is being added to your home screen.",
          });
        }
        return;
      } catch {
        // Fallback to manual instructions modal if prompt fails
      }
    }

    setActiveTab(isIOS ? "ios" : "android");
    setGuideOpen(true);
  };

  return (
    <InstallAppContext.Provider
      value={{
        canPromptInstall: !!deferredPrompt,
        isStandalone,
        isIOS,
        triggerInstall,
      }}
    >
      {children}

      <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="max-w-md bg-white text-slate-900 border-slate-200 rounded-2xl p-5 sm:p-6">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <img
                src={iedcLogo}
                alt="IEDC ECE App Icon"
                className="w-12 h-12 rounded-xl border border-slate-200 bg-white p-1 object-contain shadow-sm"
              />
              <div className="text-left">
                <DialogTitle className="text-lg sm:text-xl font-bold text-slate-900">
                  Add IEDC ECE to Home Screen
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-slate-600">
                  Install quick app access on your iPhone, iPad, or Android device.
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {/* Platform Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select device type"
            className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200 mt-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ios"}
              onClick={() => setActiveTab("ios")}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === "ios"
                  ? "bg-white text-blue-800 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              iPhone / iPad
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "android"}
              onClick={() => setActiveTab("android")}
              className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-bold transition-all ${
                activeTab === "android"
                  ? "bg-white text-blue-800 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Android Phone
            </button>
          </div>

          {activeTab === "ios" ? (
            <div className="space-y-3 mt-2 text-sm text-slate-700">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                    Tap the Share button <Share className="w-4 h-4 text-blue-700 inline" />
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    In Safari (bottom bar on iPhone, top-right on iPad). If using another browser on iOS, open this link in Safari.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                    Tap &ldquo;Add to Home Screen&rdquo; <PlusSquare className="w-4 h-4 text-blue-700 inline" />
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Scroll down in the share sheet and select <strong>Add to Home Screen</strong>.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <div>
                  <p className="font-semibold text-slate-900">Tap &ldquo;Add&rdquo;</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Confirm in the top-right corner to launch IEDC ECE directly like a native app.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 mt-2 text-sm text-slate-700">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <div>
                  <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                    Open Browser Menu <MoreVertical className="w-4 h-4 text-blue-700 inline" />
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Tap the three-dots menu in the top-right corner of Chrome (or your Android browser).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <span className="w-6 h-6 rounded-full bg-blue-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <div>
                  <p className="font-semibold text-slate-900 flex items-center gap-1.5">
                    Select &ldquo;Install app&rdquo; or &ldquo;Add to Home screen&rdquo;
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Tap <strong>Install</strong> to place the IEDC ECE app icon on your Android home screen.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="pt-2 flex justify-end">
            <Button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="bg-blue-900 hover:bg-blue-800 text-white font-semibold rounded-xl px-5"
            >
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </InstallAppContext.Provider>
  );
}

export function useInstallApp() {
  return useContext(InstallAppContext);
}

interface InstallAppButtonProps {
  variant?: "hero" | "drawer" | "footer";
  onAction?: () => void;
}

export function InstallAppButton({ variant = "footer", onAction }: InstallAppButtonProps) {
  const { isStandalone, triggerInstall } = useInstallApp();

  const handleClick = async () => {
    await triggerInstall();
    onAction?.();
  };

  if (variant === "hero") {
    if (isStandalone) return null;
    return (
      <button
        type="button"
        onClick={handleClick}
        className="lg:hidden mt-4 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-sm shadow-lg transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <Download className="w-4 h-4" />
        <span>Download App</span>
      </button>
    );
  }

  if (variant === "drawer") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="lg:hidden w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
      >
        {isStandalone ? <CheckCircle2 className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
        <span>{isStandalone ? "App Installed" : "Download App"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="lg:hidden mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
    >
      {isStandalone ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
      <span>{isStandalone ? "App Installed" : "Download App"}</span>
    </button>
  );
}
