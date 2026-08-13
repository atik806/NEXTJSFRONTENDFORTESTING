"use client";

import { useEffect, useState } from "react";







export default function AdminDashboard() {
const [user, setUser] = useState<any>(null);
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);


    return(
        <div>
            <h1><center>
                 Welcome Giganigga!
            </center>
               
            </h1>
        </div>
    )

}