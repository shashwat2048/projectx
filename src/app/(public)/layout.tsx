import { ThemeProvider } from "@/components/theme-provider";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { StarsBackground } from "@/components/animate-ui/backgrounds/stars-bg";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {/* Parent container */}
      <div className="relative w-full min-h-screen overflow-hidden">
        
        {/* Star background fills entire screen */}
        <StarsBackground className="absolute inset-0 z-0 pointer-events-none">
          {/* This way you can layer extra stuff under main if needed */}
        </StarsBackground>
        
        {/* Main content */}
        <main className="relative z-10 min-h-screen flex items-center justify-center">
          {children}
          <SmoothCursor />
        </main>

      </div>
    </ThemeProvider>
  );
}
