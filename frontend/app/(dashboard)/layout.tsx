
import NavbarAdmin from "@/app/components/Navbar";
export default function AdminLayout({
    children
} : {
    children : React.ReactNode
}) {

    return (
        <div>
            <NavbarAdmin />
            {children}
        </div>
    )
}