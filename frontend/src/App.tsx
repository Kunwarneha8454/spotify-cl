import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { Button } from "./components/ui/button"
function App() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <SignedOut>
        <SignInButton>
          <Button>Sign In</Button>
        </SignInButton>
      </SignedOut>

      <SignedIn>
        <div className="flex flex-col items-center gap-4">
          <h1 className="text-3xl font-bold">
            Welcome to Spotify Clone 🎵
          </h1>
          <UserButton />
        </div>
      </SignedIn>
    </div>
  );
}

export default App;