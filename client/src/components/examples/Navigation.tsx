import Navigation from "../Navigation";

export default function NavigationExample() {
  return (
    <div className="h-screen">
      <Navigation />
      <div className="pt-20">
        <div className="p-8">
          <p className="text-muted-foreground">Scroll to see the navigation bar change</p>
        </div>
      </div>
    </div>
  );
}
