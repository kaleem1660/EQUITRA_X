
import streamlit as st
import pandas as pd
import plotly.graph_objects as go
from datetime import datetime

# -----------------------------------
# PAGE CONFIGURATION
# -----------------------------------
st.set_page_config(
    page_title="EQUITRA X | Investment Intelligence",
    page_icon="📈",
    layout="wide",
    initial_sidebar_state="expanded"
)

# -----------------------------------
# CUSTOM DESIGN
# -----------------------------------
st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

html, body, [class*="css"] {
    font-family: 'Inter', sans-serif;
}

.stApp {
    background: #080e1a;
    color: #f1f5f9;
}

[data-testid="stSidebar"] {
    background: #0d1728;
    border-right: 1px solid #1d2c43;
}

[data-testid="stMetric"] {
    background: linear-gradient(135deg, #111f35, #142943);
    padding: 20px;
    border: 1px solid #263b55;
    border-radius: 14px;
}

[data-testid="stMetricLabel"] {
    color: #9aabc1;
}

[data-testid="stMetricValue"] {
    color: #ffffff;
}

.hero {
    background: linear-gradient(110deg, #122b43, #123d48, #10243a);
    padding: 32px;
    border-radius: 18px;
    border: 1px solid #28536a;
    margin-bottom: 25px;
}

.hero h1 {
    font-size: 35px;
    color: #ffffff;
    font-weight: 800;
    margin-bottom: 8px;
}

.hero p {
    color: #b5c9d9;
    font-size: 15px;
}

.section-title {
    color: #e8f1fa;
    font-size: 21px;
    font-weight: 700;
    margin-top: 25px;
}

.small-label {
    color: #8fa5bc;
    font-size: 12px;
    letter-spacing: 1px;
    font-weight: 600;
}

.status {
    color: #40d9a0;
    font-weight: 700;
}

div.stButton > button {
    background: #12a982;
    color: white;
    border: none;
    border-radius: 9px;
    font-weight: 600;
}

div.stButton > button:hover {
    background: #0d8f6d;
    color: white;
}
</style>
""", unsafe_allow_html=True)

# -----------------------------------
# SAMPLE DATA (ILLUSTRATIVE)
# -----------------------------------
market_data = pd.DataFrame({
    "Symbol": ["FFC", "OGDC", "LUCK", "UBL", "SYS", "EFERT"],
    "Company": [
        "Fauji Fertilizer",
        "Oil & Gas Development",
        "Lucky Cement",
        "United Bank",
        "Systems Limited",
        "Engro Fertilizers"
    ],
    "Price (PKR)": [285.40, 125.70, 742.50, 385.20, 148.60, 198.30],
    "Change (%)": [2.35, -0.85, 1.42, 0.65, -1.20, 1.85],
    "Sector": [
        "Fertilizer", "Oil & Gas", "Cement",
        "Banking", "Technology", "Fertilizer"
    ]
})

# -----------------------------------
# SIDEBAR
# -----------------------------------
with st.sidebar:
    st.markdown("## 📈 EQUITRA X")
    st.caption("INVESTMENT INTELLIGENCE")

    st.divider()

    page = st.radio(
        "NAVIGATION",
        [
            "Overview",
            "Market Intelligence",
            "Company Intelligence",
            "Financial Analysis",
            "Stock Screener",
            "Portfolio",
            "Technical Analysis",
            "Valuation",
            "Risk Intelligence",
            "AI Analyst"
        ]
    )

    st.divider()

    st.markdown("**PLATFORM STATUS**")
    st.markdown('<p class="status">● Interface Active</p>',
                unsafe_allow_html=True)
    st.caption("Market data: Illustrative demo")
    st.caption(f"Date: {datetime.now().strftime('%d %b %Y')}")

# -----------------------------------
# MAIN HEADER
# -----------------------------------
st.markdown("""
<div class="hero">
    <div class="small-label">NEXT-GENERATION FINANCIAL TECHNOLOGY</div>
    <h1>EQUITRA X Intelligence</h1>
    <p>Advanced equity research, financial analytics and
    portfolio intelligence — unified in one platform.</p>
</div>
""", unsafe_allow_html=True)

# -----------------------------------
# OVERVIEW
# -----------------------------------
if page == "Overview":

    st.markdown("### Investment Intelligence Overview")
    st.caption("Illustrative demonstration figures — not live PSX prices.")

    c1, c2, c3, c4 = st.columns(4)

    c1.metric("Market Universe", "536", "+12")
    c2.metric("Watchlist Stocks", "08", "+2")
    c3.metric("Portfolio Value", "PKR 1.25M", "+4.8%")
    c4.metric("Risk Indicator", "Moderate", "Stable")

    st.markdown('<div class="section-title">Market Performance</div>',
                unsafe_allow_html=True)

    left, right = st.columns([2, 1])

    with left:
        dates = pd.date_range(end=datetime.now(), periods=30)

        chart_data = pd.DataFrame({
            "Date": dates,
            "Market Index": [
                100 + i * 0.65 + ((i % 5) - 2) * 0.8
                for i in range(30)
            ]
        })

        fig = go.Figure()

        fig.add_trace(go.Scatter(
            x=chart_data["Date"],
            y=chart_data["Market Index"],
            mode="lines",
            name="Illustrative Index",
            line=dict(color="#22d3a6", width=3),
            fill="tozeroy",
            fillcolor="rgba(34,211,166,0.08)"
        ))

        fig.update_layout(
            template="plotly_dark",
            paper_bgcolor="#0d1728",
            plot_bgcolor="#0d1728",
            height=350,
            margin=dict(l=15, r=15, t=25, b=15),
            showlegend=False,
            xaxis_title="Date",
            yaxis_title="Index (illustrative)"
        )

        st.plotly_chart(fig, use_container_width=True)

    with right:
        st.markdown("#### Intelligence Snapshot")

        st.info("Fundamental Analysis\n\nFinancial ratio evaluation and company performance.")

        st.success("Portfolio Analytics\n\nHoldings, returns and asset allocation.")

        st.warning("Risk Monitoring\n\nExposure, concentration and risk indicators.")

    st.markdown('<div class="section-title">Market Watchlist</div>',
                unsafe_allow_html=True)

    display_data = market_data.copy()
    display_data["Change (%)"] = display_data["Change (%)"].map(
        lambda x: f"{x:+.2f}%"
    )

    st.dataframe(
        display_data,
        use_container_width=True,
        hide_index=True
    )

# -----------------------------------
# MARKET INTELLIGENCE
# -----------------------------------
elif page == "Market Intelligence":

    st.title("🌐 Market Intelligence")
    st.caption("Illustrative PSX market universe")

    sector = st.selectbox(
        "Filter by sector",
        ["All Sectors"] + sorted(market_data["Sector"].unique().tolist())
    )

    filtered = market_data.copy()

    if sector != "All Sectors":
        filtered = filtered[filtered["Sector"] == sector]

    st.dataframe(filtered, use_container_width=True, hide_index=True)

# -----------------------------------
# COMPANY INTELLIGENCE
# -----------------------------------
elif page == "Company Intelligence":

    st.title("🏢 Company Intelligence")

    symbol = st.selectbox("Select Company", market_data["Symbol"])

    company = market_data[market_data["Symbol"] == symbol].iloc[0]

    a, b, c = st.columns(3)
    a.metric("Symbol", company["Symbol"])
    b.metric("Illustrative Price", f"PKR {company['Price (PKR)']}")
    c.metric("Sector", company["Sector"])

    st.info(
        f"Company profile: {company['Company']}. "
        "Verified financial statements and market feeds are not connected yet."
    )

# -----------------------------------
# FINANCIAL ANALYSIS
# -----------------------------------
elif page == "Financial Analysis":

    st.title("📊 Financial Analysis Engine")
    st.caption("Enter financial figures to calculate key ratios.")

    revenue = st.number_input("Revenue (PKR)", min_value=0.0, value=1000000.0)
    net_income = st.number_input("Net Income (PKR)", min_value=0.0, value=150000.0)
    total_assets = st.number_input("Total Assets (PKR)", min_value=0.0, value=2000000.0)
    equity = st.number_input("Shareholders' Equity (PKR)", min_value=0.0, value=1000000.0)

    if st.button("Calculate Financial Ratios"):
        st.subheader("Analysis Results")

        col1, col2, col3 = st.columns(3)

        col1.metric(
            "Net Profit Margin",
            f"{net_income / revenue * 100:.2f}%" if revenue else "N/A"
        )

        col2.metric(
            "ROA",
            f"{net_income / total_assets * 100:.2f}%"
            if total_assets else "N/A"
        )

        col3.metric(
            "ROE",
            f"{net_income / equity * 100:.2f}%"
            if equity else "N/A"
        )

# -----------------------------------
# STOCK SCREENER
# -----------------------------------
elif page == "Stock Screener":

    st.title("🔎 Stock Screener")

    max_price = st.slider(
        "Maximum share price (PKR)",
        50, 1000, 500
    )

    results = market_data[
        market_data["Price (PKR)"] <= max_price
    ]

    st.write(f"Matching companies: {len(results)}")
    st.dataframe(results, use_container_width=True, hide_index=True)

# -----------------------------------
# PORTFOLIO
# -----------------------------------
elif page == "Portfolio":

    st.title("💼 Portfolio Intelligence")

    if "holdings" not in st.session_state:
        st.session_state.holdings = []

    with st.form("add_holding"):
        symbol = st.selectbox("Stock", market_data["Symbol"])
        quantity = st.number_input("Quantity", min_value=1, value=10)
        purchase_price = st.number_input(
            "Purchase price (PKR)", min_value=0.01, value=100.0
        )

        submitted = st.form_submit_button("Add Holding")

        if submitted:
            st.session_state.holdings.append({
                "Symbol": symbol,
                "Quantity": quantity,
                "Purchase Price": purchase_price
            })
            st.success("Holding added successfully.")

    if st.session_state.holdings:
        portfolio = pd.DataFrame(st.session_state.holdings)
        st.dataframe(portfolio, use_container_width=True, hide_index=True)

        invested = (
            portfolio["Quantity"] * portfolio["Purchase Price"]
        ).sum()

        st.metric("Total Invested Capital", f"PKR {invested:,.2f}")
    else:
        st.info("Your portfolio is currently empty.")

# -----------------------------------
# TECHNICAL ANALYSIS
# -----------------------------------
elif page == "Technical Analysis":

    st.title("📉 Technical Intelligence")

    selected = st.selectbox("Select stock", market_data["Symbol"])

    prices = [
        100 + i * 1.1 + ((i % 6) - 3) * 1.7
        for i in range(50)
    ]

    technical_fig = go.Figure()

    technical_fig.add_trace(go.Scatter(
        y=prices,
        mode="lines",
        name=selected,
        line=dict(color="#38bdf8", width=3)
    ))

    technical_fig.update_layout(
        template="plotly_dark",
        title=f"{selected} — Illustrative Price Trend",
        height=400,
        paper_bgcolor="#0d1728",
        plot_bgcolor="#0d1728"
    )

    st.plotly_chart(technical_fig, use_container_width=True)

# -----------------------------------
# VALUATION
# -----------------------------------
elif page == "Valuation":

    st.title("💰 Valuation Intelligence")
    st.subheader("Gordon Growth Dividend Discount Model")

    dividend = st.number_input("Last Dividend D0", min_value=0.0, value=10.0)
    growth = st.number_input("Growth Rate (%)", min_value=0.0, value=5.0)
    required_return = st.number_input("Required Return (%)", min_value=0.0, value=12.0)

    g = growth / 100
    r = required_return / 100

    if st.button("Calculate Intrinsic Value"):
        if r > g and r > 0:
            intrinsic_value = dividend * (1 + g) / (r - g)
            st.metric("Estimated Intrinsic Value", f"PKR {intrinsic_value:,.2f}")
        else:
            st.error("Required return must be greater than growth rate.")

# -----------------------------------
# RISK INTELLIGENCE
# -----------------------------------
elif page == "Risk Intelligence":

    st.title("🛡️ Risk Intelligence")

    investment = st.number_input(
        "Total Investment (PKR)", min_value=0.0, value=500000.0
    )

    cash = st.number_input(
        "Cash Balance (PKR)", min_value=0.0, value=100000.0
    )

    if investment > 0:
        cash_ratio = cash / investment * 100
        st.metric("Cash as % of Investment", f"{cash_ratio:.2f}%")

        if cash_ratio < 10:
            st.warning("Low cash allocation. Review liquidity exposure.")
        else:
            st.success("Cash allocation recorded.")

# -----------------------------------
# AI ANALYST
# -----------------------------------
elif page == "AI Analyst":

    st.title("🤖 EQUITRA AI Analyst")
    st.caption("AI integration will be connected in the next development phase.")

    question = st.text_area(
        "Ask your financial research question",
        placeholder="Example: Explain how ROE helps evaluate a company."
    )

    if st.button("Submit Question"):
        if question.strip():
            st.info(
                "Your question has been received. "
                "The live AI analysis engine is not connected yet."
            )
        else:
            st.warning("Please enter a question.")

# -----------------------------------
# FOOTER
# -----------------------------------
st.divider()

st.caption(
    "EQUITRA X | Investment Intelligence Platform | "
    "Demonstration interface — sample data is illustrative, not live market data."
)
