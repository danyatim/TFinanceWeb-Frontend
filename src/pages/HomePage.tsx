import {useAuth} from '@/hooks/useAuth';
import NavButton from "@/components/NavButton.tsx";
import FinancialCard from "@/components/FinancialCard.tsx";
import './HomePage.css'
import {useState} from "react";

export function HomePage() {
    const {isAuthenticated, user} = useAuth();
    const [activeTab, setActiveTab] = useState('Главная')

    const [revenue, setRevenue] = useState(453.3);
    const [expenses, setExpenses] = useState(4324.45);
    const [profit, setProfit] = useState(342342.76);

    if (!isAuthenticated) {
        return (
            <div className="container">
                <h1>Welcome to T-Finance-Web</h1>
                {isAuthenticated ? (
                    <div className="card">
                        <h2>Hello, {user?.username}!</h2>
                        <p>You are successfully logged in.</p>
                    </div>
                ) : (
                    <div className="card">
                        <h2>Please log in</h2>
                        <p>You need to log in to access</p>
                    </div>
                )}
            </div>
        );
    } else {
        return (
            <>
                {/* Main Area */}
                <div className="main-area">
                    {/* Navigation Tabs */}
                    <div className="nav-tabs">
                        <NavButton current={activeTab} onClick={() => setActiveTab('Профиль')}>Профиль</NavButton>
                        <NavButton current={activeTab} onClick={() => setActiveTab('Главная')}>Главная</NavButton>
                        <NavButton current={activeTab} onClick={() => setActiveTab('Склад')}>Склад</NavButton>
                    </div>

                    {/* Financial Cards */}
                    <div className="financial-cards">
                        <FinancialCard CardTitle="Выручка" CardValue={revenue}></FinancialCard>
                        <FinancialCard CardTitle="Расходы" CardValue={expenses}></FinancialCard>
                        <FinancialCard CardTitle="Прибыль" CardValue={profit}></FinancialCard>
                    </div>

                    {/* Bottom Section */}
                    <div className="bottom-section">

                        {/* Accounts Card */}
                        {/*<AccountsCard accounts={bankAccounts} onUpdateAccounts={handleBankAccounts}></AccountsCard>*/}

                        {/* Empty Content Card */}
                        <div className="empty-card">
                            {/* Empty content area */}
                        </div>
                    </div>
                </div>
            </>

        )
    }

}
