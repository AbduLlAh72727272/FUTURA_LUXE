export default function AccountPage() {
  return (
    <div className="container mx-auto px-6 md:px-10 py-12">
      <h1 className="text-3xl font-semibold">Your Account</h1>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="holo-card p-6"><h2 className="font-semibold mb-2">Profile</h2><p className="text-platinum/70">Manage your details and preferences.</p></div>
        <div className="holo-card p-6"><h2 className="font-semibold mb-2">Orders</h2><p className="text-platinum/70">Track your recent orders and returns.</p></div>
        <div className="holo-card p-6"><h2 className="font-semibold mb-2">Membership</h2><p className="text-platinum/70">Silver • Gold • Black Card (perks preview)</p></div>
      </div>
    </div>
  )
}
