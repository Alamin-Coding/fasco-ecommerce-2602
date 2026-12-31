import React from "react";
import Image from "./Image";
import Logo from "../assets/logo.png";
import { Link } from "react-router";
import Button from "./Button";

const Navbar = () => {
	return (
		<nav>
			<div className="container">
				<div className="flex justify-between items-center mt-[70px] mb-[94px]">
					<div className="">
						<Image imgSrc={Logo} />
					</div>
					<div className="flex gap-x-14.5 items-center">
						<ul className="flex gap-x-14.5 text-[#484848] font-poppins font-normal">
							<li>
								<Link>Home</Link>
							</li>
							<li>
								<Link>Deals</Link>
							</li>
							<li>
								<Link>New Arrivals</Link>
							</li>
							<li>
								<Link>Packages</Link>
							</li>
						</ul>
						<div className="">
                            <Button className={"mr-14.5 hover:bg-black hover:text-white duration-300"}>Sign in</Button>
                            <Button className={"hover:bg-black hover:text-white duration-300"}>Sign Up</Button>

					
						</div>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
