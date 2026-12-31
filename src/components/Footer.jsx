import React from "react";
import Image from "./Image";
import Logo from "../assets/logo.png";
import { Link } from "react-router";

const Footer = () => {
	return (
		<>
			<footer className="border-t border-[#DEDFE1] py-7.5">
				<div className="container">
					<div className="flex items-center justify-between">
						<Image imgSrc={Logo} />
						<div className="">
							<ul className="flex gap-x-9.5 text-[#484848] font-poppins font-normal">
								<li>
									<Link>Support Center</Link>
								</li>
								<li>
									<Link>Invoicing</Link>
								</li>
								<li>
									<Link>Contract</Link>
								</li>
								<li>
									<Link>Careers</Link>
								</li>
								<li>
									<Link>FAQ,s</Link>
								</li>
							</ul>
						</div>
					</div>
					<div className="mt-12.5">
						<h4 className="text-center text-xs font-normal font-poppins text-[#484848]">
							Copyright &copy;2027 Xpro . All Rights Reseved.
						</h4>
					</div>
				</div>
			</footer>
		</>
	);
};

export default Footer;
