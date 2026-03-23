import { Link } from "react-router";
import { PlusIcon } from "lucide-react";

const Navbar = () => {
    return <header className="bg-base-300 border-b border-base-content/10">
        <div className="container mx-auto max-w-6xl px-4 py-4">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-primary font-mono tracking-tighter">
                    Thinkboard
                </h1>
                <div className="flex items-center gap-4">
                    <Link to={"/create"} className="btn btn-primary">
                        <span><PlusIcon /></span>
                        Create Note
                    </Link>
                </div>

            </div>

        </div>

    </header>
}

export default Navbar;