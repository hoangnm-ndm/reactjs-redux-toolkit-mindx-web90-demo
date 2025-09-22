import React from "react";
import { useSelector } from "react-redux";

const Footer = () => {
	const count = useSelector((state) => state.counter.count);
	return <div>Footer: {count}</div>;
};

export default Footer;
