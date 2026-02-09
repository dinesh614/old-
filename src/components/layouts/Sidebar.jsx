import React, { useRef } from "react";
import { NavLink } from "react-router-dom";
import { Ripple } from "primereact/ripple";
import { StyleClass } from "primereact/styleclass";

const SidebarFn = () => {
  const stocksRef = useRef(null);
  const commoditiesRef = useRef(null);
  const debtFundsRef = useRef(null);
  const reportsRef = useRef(null);

  const linkClass = ({ isActive }) =>
    `p-ripple flex align-items-center cursor-pointer p-3 border-round w-full
     ${isActive ? "surface-200 font-bold" : "text-700 hover:surface-100"}`;

  return (
    <div className="surface-section h-screen flex-shrink-0 border-right-1 surface-border" style={{ width: "280px" }}>
      <ul className="list-none p-3 m-0">

        {/* Dashboard */}
        <li>
          <NavLink to="/dashboard" className={linkClass}>
            <i className="pi pi-home mr-2"></i>
            <span>Dashboard</span>
            <Ripple />
          </NavLink>
        </li>

        {/* Stocks */}
        <li>
          <StyleClass nodeRef={stocksRef} selector="@next" enterFromClassName="hidden" enterActiveClassName="slidedown"
            leaveToClassName="hidden" leaveActiveClassName="slideup">
            <a ref={stocksRef} className="p-ripple flex align-items-center cursor-pointer p-3 border-round text-700 hover:surface-100">
              <i className="pi pi-chart-line mr-2"></i>
              <span>Stocks</span>
              <i className="pi pi-chevron-down ml-auto"></i>
              <Ripple />
            </a>
          </StyleClass>

          <ul className="list-none pl-3 hidden">
            <li>
              <NavLink to="/stocks/equity" className={linkClass}>
                <i className="pi pi-table mr-2"></i>
                Equity Stocks
                <Ripple />
              </NavLink>
            </li>
            <li>
              <NavLink to="/stocks/bank" className={linkClass}>
                <i className="pi pi-briefcase mr-2"></i>
                Bank Stocks
                <Ripple />
              </NavLink>
            </li>
          </ul>
        </li>

        {/* Commodities */}
        <li>
          <StyleClass nodeRef={commoditiesRef} selector="@next" enterFromClassName="hidden" enterActiveClassName="slidedown"
            leaveToClassName="hidden" leaveActiveClassName="slideup">
            <a ref={commoditiesRef} className="p-ripple flex align-items-center cursor-pointer p-3 border-round text-700 hover:surface-100">
              <i className="pi pi-wallet mr-2"></i>
              <span>Commodities</span>
              <i className="pi pi-chevron-down ml-auto"></i>
              <Ripple />
            </a>
          </StyleClass>

          <ul className="list-none pl-3 hidden">
            <li>
              <NavLink to="/commodities/gold-etf" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Gold
                <Ripple />
              </NavLink>
            </li>
            <li>
              <NavLink to="/commodities/silver-etf" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Silver
                <Ripple />
              </NavLink>
            </li>
          </ul>
        </li>

        {/* Mutual Funds */}
        <li>
          <NavLink to="/mutual-funds" className={linkClass}>
            <i className="pi pi-users mr-2"></i>
            Mutual Funds
            <Ripple />
          </NavLink>
        </li>
        {/* Debt Funds */}
          <li>
          <StyleClass nodeRef={debtFundsRef } selector="@next" enterFromClassName="hidden" enterActiveClassName="slidedown"
            leaveToClassName="hidden" leaveActiveClassName="slideup">
            <a ref={debtFundsRef} className="p-ripple flex align-items-center cursor-pointer p-3 border-round text-700 hover:surface-100">
              <i className="pi pi-wallet mr-2"></i>
              <span>Debt Funds</span>
              <i className="pi pi-chevron-down ml-auto"></i>
              <Ripple />
            </a>
          </StyleClass>

          <ul className="list-none pl-3 hidden">
            <li>
              <NavLink to="/debt-fund/bank/fd" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Bank FD
                <Ripple />
              </NavLink>
            </li>
            <li>
              <NavLink to="/debt-fund/bank/rd" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Bank RD
                <Ripple />
              </NavLink>
            </li>
             <li>
              <NavLink to="/debt-fund/postoffice/rd" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                PostOffice RD
                <Ripple />
              </NavLink>
            </li>
            <li>
              <NavLink to="/debt-fund/postoffice/sms" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                PostOffice SMS
                <Ripple />
              </NavLink>
            </li>   
            <li>
              <NavLink to="/debt-fund/ppf" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Axis Bank PPF
                <Ripple />
              </NavLink>
            </li>
          </ul>
        </li>

        {/* Reports */}
        <li>
          <StyleClass nodeRef={reportsRef} selector="@next" enterFromClassName="hidden" enterActiveClassName="slidedown"
            leaveToClassName="hidden" leaveActiveClassName="slideup">
            <a ref={reportsRef} className="p-ripple flex align-items-center cursor-pointer p-3 border-round text-700 hover:surface-100">
              <i className="pi pi-wallet mr-2"></i>
              <span>Reports</span>
              <i className="pi pi-chevron-down ml-auto"></i>
              <Ripple />
            </a>
          </StyleClass>

          <ul className="list-none pl-3 hidden">
            <li>
              <NavLink to="/commodities/gold-etf" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Profit
                <Ripple />
              </NavLink>
            </li>
            <li>
              <NavLink to="/commodities/silver-etf" className={linkClass}>
                <i className="pi pi-circle mr-2"></i>
                Loss
                <Ripple />
              </NavLink>
            </li>
          </ul>
        </li>

      </ul>
    </div>
  );
};

export default SidebarFn;
