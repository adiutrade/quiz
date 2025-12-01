// questionBank.js
// 150-question bank for Share India Quiz

const questionBank = [
  // ================= FIRST 100 (Derivatives, Markets, Strategies) =================

  // ================= EASY (34) =================
  {
    q: "What does a call option buyer get?",
    options: ["Right to buy", "Right to sell", "Obligation to buy", "None"],
    answer: 0,
    difficulty: "easy",
    exp: "A call option gives the buyer the right, not the obligation, to buy the underlying."
  },
  {
    q: "Put option buyer gets:",
    options: ["Right to buy", "Right to sell", "Obligation to sell", "None"],
    answer: 1,
    difficulty: "easy",
    exp: "A put option gives the buyer the right, not the obligation, to sell the underlying."
  },
  {
    q: "Who regulates stock market in India?",
    options: ["RBI", "SEBI", "NSE", "BSE"],
    answer: 1,
    difficulty: "easy",
    exp: "SEBI (Securities and Exchange Board of India) regulates the securities market."
  },
  {
    q: "Max loss for option buyer:",
    options: ["Unlimited", "Premium paid", "Strike price", "Contract value"],
    answer: 1,
    difficulty: "easy",
    exp: "An option buyer can lose at most the premium paid."
  },
  {
    q: "Weekly NIFTY expiry is on:",
    options: ["Mon", "Tue", "Thu", "Fri"],
    answer: 2,
    difficulty: "easy",
    exp: "NIFTY weekly options currently expire on Thursday, unless changed by the exchange."
  },
  {
    q: "Futures are:",
    options: ["Right", "Obligation", "Optional", "Not traded"],
    answer: 1,
    difficulty: "easy",
    exp: "Futures are standardized exchange-traded contracts with an obligation to buy/sell."
  },
  {
    q: "Index options in India are:",
    options: ["Physical", "Cash settled", "Delivery based", "Illegal"],
    answer: 1,
    difficulty: "easy",
    exp: "Index options like Nifty and Bank Nifty are cash settled."
  },
  {
    q: "Who uses derivatives for hedging?",
    options: ["Speculators", "Arbitrageurs", "Hedgers", "None"],
    answer: 2,
    difficulty: "easy",
    exp: "Hedgers use derivatives to reduce or offset existing price risk."
  },
  {
    q: "Which is an exchange?",
    options: ["SEBI", "NSE", "RBI", "NPCI"],
    answer: 1,
    difficulty: "easy",
    exp: "NSE (National Stock Exchange) is a securities exchange."
  },
  {
    q: "Lot size represents:",
    options: ["No. of shares", "No. of brokers", "Margin", "Tax"],
    answer: 0,
    difficulty: "easy",
    exp: "Lot size is the fixed number of shares in one F&O contract."
  },
  {
    q: "Premium is paid by:",
    options: ["Seller", "Buyer", "Exchange", "Broker"],
    answer: 1,
    difficulty: "easy",
    exp: "The option buyer pays the premium; the seller receives it."
  },
  {
    q: "Time decay is measured by:",
    options: ["Delta", "Vega", "Theta", "Gamma"],
    answer: 2,
    difficulty: "easy",
    exp: "Theta measures how much an option’s price decays with time, all else equal."
  },
  {
    q: "Volatility effect is measured by:",
    options: ["Theta", "Vega", "Gamma", "Rho"],
    answer: 1,
    difficulty: "easy",
    exp: "Vega measures sensitivity of option price to changes in implied volatility."
  },
  {
    q: "Futures MTM happens:",
    options: ["Daily", "Weekly", "Monthly", "Never"],
    answer: 0,
    difficulty: "easy",
    exp: "Futures are marked-to-market daily and profits/losses are settled."
  },
  {
    q: "Clearing corporation guarantees:",
    options: ["Trade settlement", "IPO", "Dividends", "Loans"],
    answer: 0,
    difficulty: "easy",
    exp: "Clearing corporations guarantee settlement of trades between members."
  },
  {
    q: "Bullish view uses:",
    options: ["Buy Put", "Short Futures", "Long Futures", "Sell Call"],
    answer: 2,
    difficulty: "easy",
    exp: "Going long futures is typically a bullish strategy."
  },
  {
    q: "Put option is in-the-money when:",
    options: ["Spot > Strike", "Spot < Strike", "Spot = Strike", "Never"],
    answer: 1,
    difficulty: "easy",
    exp: "A put is ITM if the strike is greater than the spot price."
  },
  {
    q: "Call option is in-the-money when:",
    options: ["Spot > Strike", "Spot < Strike", "Spot = Strike", "Never"],
    answer: 0,
    difficulty: "easy",
    exp: "A call is ITM if the spot is greater than the strike."
  },
  {
    q: "Regular stock market timing (equity cash) in India:",
    options: ["9:15–3:30", "10–4", "24x7", "12–6"],
    answer: 0,
    difficulty: "easy",
    exp: "The normal trading session runs from 9:15 AM to 3:30 PM."
  },
  {
    q: "Common tick size for equity cash segment is:",
    options: ["5p", "10p", "1 rupee", "50p"],
    answer: 0,
    difficulty: "easy",
    exp: "Most stocks trade with a tick size of ₹0.05."
  },
  {
    q: "SEBI full form:",
    options: [
      "Securities & Exchange Board of India",
      "Simple Exchange Board of India",
      "Savings & Equity Board of India",
      "None"
    ],
    answer: 0,
    difficulty: "easy",
    exp: "SEBI stands for Securities and Exchange Board of India."
  },
  {
    q: "Arbitrage means:",
    options: ["Speculation", "Hedging", "Price difference profit", "Random trade"],
    answer: 2,
    difficulty: "easy",
    exp: "Arbitrage is low-risk profit from price differences for the same asset."
  },
  {
    q: "Long call payoff is:",
    options: ["Unlimited gain", "Limited gain", "Unlimited loss", "Flat"],
    answer: 0,
    difficulty: "easy",
    exp: "The upside is theoretically unlimited for a long call."
  },
  {
    q: "Long put payoff is:",
    options: ["Unlimited gain", "Limited gain", "Unlimited loss", "None"],
    answer: 1,
    difficulty: "easy",
    exp: "Maximum gain on a long put is limited to (strike − 0) minus premium."
  },
  {
    q: "Short call risk is:",
    options: ["Limited", "Unlimited", "No risk", "Fixed"],
    answer: 1,
    difficulty: "easy",
    exp: "Short naked calls can have unlimited loss if the underlying rallies hard."
  },
  {
    q: "Short put risk is:",
    options: ["Unlimited", "Limited", "None", "Fixed"],
    answer: 0,
    difficulty: "easy",
    exp: "If the underlying crashes towards zero, short put losses can be very large."
  },
  {
    q: "ATM option means:",
    options: ["At strike", "Spot close to strike", "Deep ITM", "Deep OTM"],
    answer: 1,
    difficulty: "easy",
    exp: "At-the-money means spot is approximately equal to strike."
  },
  {
    q: "OTM call has:",
    options: ["Intrinsic value", "Only time value", "Both values", "No value"],
    answer: 1,
    difficulty: "easy",
    exp: "OTM options have zero intrinsic value and only time value."
  },
  {
    q: "OTM put has:",
    options: ["Intrinsic value", "Only time value", "Both values", "No value"],
    answer: 1,
    difficulty: "easy",
    exp: "Out-of-the-money puts only carry time value."
  },
  {
    q: "Option premium is:",
    options: ["Only intrinsic", "Only time", "Intrinsic + Time", "None"],
    answer: 2,
    difficulty: "easy",
    exp: "Total premium = intrinsic value + time value."
  },
  {
    q: "Hedging reduces:",
    options: ["Profit", "Risk", "Liquidity", "Orders"],
    answer: 1,
    difficulty: "easy",
    exp: "Hedging is done primarily to reduce risk, not necessarily to increase profit."
  },
  {
    q: "Speculators aim for:",
    options: ["Safety", "Arbitrage", "Profit from moves", "Long-term investing"],
    answer: 2,
    difficulty: "easy",
    exp: "Speculators take directional views to profit from price movements."
  },
  {
    q: "F&O stands for:",
    options: ["Future & Option", "Finance & Order", "Fund & Offer", "None"],
    answer: 0,
    difficulty: "easy",
    exp: "F&O = Futures & Options."
  },
  {
    q: "Stop-loss is used to:",
    options: ["Increase risk", "Limit loss", "Increase margin", "Delay trade"],
    answer: 1,
    difficulty: "easy",
    exp: "A stop-loss order is placed to cut losses when price goes against the position."
  },

  // ================= MEDIUM (33) =================
  {
    q: "Intrinsic value of call:",
    options: ["Strike − Spot", "Spot − Strike", "Premium − Spot", "None"],
    answer: 1,
    difficulty: "medium",
    exp: "Call intrinsic value = max(Spot − Strike, 0)."
  },
  {
    q: "Intrinsic value of put:",
    options: ["Strike − Spot", "Spot − Strike", "None", "Premium"],
    answer: 0,
    difficulty: "medium",
    exp: "Put intrinsic value = max(Strike − Spot, 0)."
  },
  {
    q: "Gamma measures:",
    options: ["Δ change", "θ change", "Vega speed", "Interest rate"],
    answer: 0,
    difficulty: "medium",
    exp: "Gamma is the rate of change of Delta with respect to the underlying price."
  },
  {
    q: "Vega is usually highest for:",
    options: ["Deep ITM options", "Deep OTM options", "ATM options", "Expired options"],
    answer: 2,
    difficulty: "medium",
    exp: "At-the-money options are most sensitive to changes in volatility."
  },
  {
    q: "Which is European style in India?",
    options: ["Index options", "Stock options", "Currency futures", "All"],
    answer: 0,
    difficulty: "medium",
    exp: "Index options like Nifty are European style; they can be exercised only on expiry."
  },
  {
    q: "Which is physically settled in India?",
    options: ["Index options", "Stock F&O", "Currency derivatives", "None"],
    answer: 1,
    difficulty: "medium",
    exp: "Most single-stock derivatives in India now follow physical settlement."
  },
  {
    q: "Cost of carry includes:",
    options: ["Interest and storage", "Only interest", "Only dividends", "Nothing"],
    answer: 0,
    difficulty: "medium",
    exp: "Cost of carry = financing (interest) + storage − income (like dividends)."
  },
  {
    q: "Rho measures sensitivity to:",
    options: ["Interest rate", "Volatility", "Time decay", "Delta"],
    answer: 0,
    difficulty: "medium",
    exp: "Rho tells you how option price changes with interest rates."
  },
  {
    q: "Call spread typically reduces:",
    options: ["Risk & reward", "Only risk", "Only reward", "None"],
    answer: 0,
    difficulty: "medium",
    exp: "Spreads limit both maximum profit and maximum loss."
  },
  {
    q: "Bear put spread is used in a:",
    options: ["Bullish view", "Bearish view", "Neutral view", "Illiquid market"],
    answer: 1,
    difficulty: "medium",
    exp: "Bear put spread profits when prices fall moderately."
  },
  {
    q: "Strangle uses:",
    options: ["Same strike", "Different strikes", "Futures", "Calendar"],
    answer: 1,
    difficulty: "medium",
    exp: "A strangle buys or sells call and put at different strikes of the same expiry."
  },
  {
    q: "Short straddle is mainly:",
    options: ["Directional strategy", "Volatility selling strategy", "Bullish", "Neutral"],
    answer: 1,
    difficulty: "medium",
    exp: "Short straddle sells volatility, expecting little movement in price."
  },
  {
    q: "Calendar spread uses:",
    options: ["Same expiry", "Same strike", "Different expiries", "Different premium"],
    answer: 2,
    difficulty: "medium",
    exp: "Calendar spread: same strike, different expiries."
  },
  {
    q: "Hedge ratio is closely related to:",
    options: ["Shares to options", "Delta", "Vega", "Time"],
    answer: 1,
    difficulty: "medium",
    exp: "Delta can be used as a hedge ratio (how many shares to hedge one option)."
  },
  {
    q: "ATM gamma is usually:",
    options: ["Low", "Highest", "Zero", "Negative"],
    answer: 1,
    difficulty: "medium",
    exp: "Gamma is highest for ATM options near expiry."
  },
  {
    q: "Higher margin is generally required for:",
    options: ["Option buyer", "Option seller", "Long futures", "Cash delivery"],
    answer: 1,
    difficulty: "medium",
    exp: "Option writers (sellers) face larger risk, so they must post higher margin."
  },
  {
    q: "Peak margin rules aim to:",
    options: ["Increase leverage", "Prevent leverage misuse", "Zero margin", "Boost profits"],
    answer: 1,
    difficulty: "medium",
    exp: "Peak margin rules restrict excessive intraday leverage."
  },
  {
    q: "MTM is associated with:",
    options: ["Options", "Futures", "Cash market alone", "IPOs"],
    answer: 1,
    difficulty: "medium",
    exp: "Futures positions are marked to market daily."
  },
  {
    q: "Premium margin applies to:",
    options: ["Buyer", "Seller", "Futures only", "None"],
    answer: 1,
    difficulty: "medium",
    exp: "Option sellers may need to post margin related to premium risk."
  },
  {
    q: "Implied volatility usually rises when:",
    options: ["Calm is expected", "Big moves expected", "Holiday comes", "On expiry"],
    answer: 1,
    difficulty: "medium",
    exp: "If the market expects big future swings, IV tends to increase."
  },
  {
    q: "Short put spread has risk that is:",
    options: ["Unlimited", "Limited", "None", "High"],
    answer: 1,
    difficulty: "medium",
    exp: "Spread structures generally cap maximum loss."
  },
  {
    q: "Arbitrage neutralizes:",
    options: ["Directional risk", "Tax", "Leverage", "Brokerage"],
    answer: 0,
    difficulty: "medium",
    exp: "Arbitrage aims for near risk-free profit by eliminating directional risk."
  },
  {
    q: "Market depth window typically shows:",
    options: ["Best bids/asks", "LTP only", "Broker names", "No info"],
    answer: 0,
    difficulty: "medium",
    exp: "Market depth displays available bid and ask orders at multiple price levels."
  },
  {
    q: "A trading halt can occur due to:",
    options: ["STT change", "Circuit limits hit", "Broker default", "None"],
    answer: 1,
    difficulty: "medium",
    exp: "Hitting index or stock circuits can trigger trading halts."
  },
  {
    q: "High Theta hurts:",
    options: ["Option buyers", "Option sellers", "Futures", "Cash"],
    answer: 0,
    difficulty: "medium",
    exp: "Time decay reduces option buyer’s position value if price doesn’t move."
  },
  {
    q: "High Vega generally benefits:",
    options: ["Option buyer", "Option seller", "Futures", "None"],
    answer: 0,
    difficulty: "medium",
    exp: "Option buyers gain when volatility (and Vega) increase."
  },
  {
    q: "OTM options have:",
    options: ["High intrinsic", "Zero intrinsic", "Always ITM", "None"],
    answer: 1,
    difficulty: "medium",
    exp: "Out-of-the-money options have no intrinsic value."
  },
  {
    q: "Deep ITM call behaves similar to:",
    options: ["Stock", "Put", "Futures", "None"],
    answer: 0,
    difficulty: "medium",
    exp: "Deep ITM calls move almost like the underlying stock (delta close to 1)."
  },
  {
    q: "Settlement guarantee is provided by:",
    options: ["Exchange only", "Broker", "Clearing corporation", "Government"],
    answer: 2,
    difficulty: "medium",
    exp: "Clearing corporation stands between buyer and seller, guaranteeing settlement."
  },
  {
    q: "Physical settlement requires:",
    options: ["Shares/funds", "Only premium", "No margin", "None"],
    answer: 0,
    difficulty: "medium",
    exp: "Physical settlement means actual delivery of shares or funds for the contract."
  },
  {
    q: "Assignment in options affects:",
    options: ["Option writer", "Option buyer", "Exchange", "Broker only"],
    answer: 0,
    difficulty: "medium",
    exp: "Assignment gives the writer the obligation to perform (deliver or take delivery)."
  },
  {
    q: "Delta of an ATM option is typically:",
    options: ["≈ 0", "≈ 0.5", "≈ 1", "Negative always"],
    answer: 1,
    difficulty: "medium",
    exp: "An at-the-money call or put usually has a delta near ±0.5."
  },
  {
    q: "Put–call parity generally:",
    options: ["Always holds theoretically", "Never holds", "Only in cash", "Only in currency"],
    answer: 0,
    difficulty: "medium",
    exp: "Put–call parity is a theoretical relationship between calls, puts, forwards and interest rates."
  },

  // ================= HARD (33) =================
  {
    q: "Long Iron Condor profits mainly in:",
    options: ["High volatility", "Low volatility", "Huge move", "No expiry"],
    answer: 1,
    difficulty: "hard",
    exp: "An iron condor is a short volatility strategy that profits if price stays in a range."
  },
  {
    q: "Box spread replicates:",
    options: ["Arbitrage loan", "Calendar spread", "Straddle", "Butterfly"],
    answer: 0,
    difficulty: "hard",
    exp: "Box spread payoff is equivalent to a risk-free loan (or borrowing)."
  },
  {
    q: "Gamma scalping aims to:",
    options: ["Maintain delta neutrality", "Increase leverage", "Reduce theta", "Earn STT"],
    answer: 0,
    difficulty: "hard",
    exp: "Gamma scalping adjusts the underlying hedge to keep delta near zero and capture volatility."
  },
  {
    q: "Highest gamma risk often lies with:",
    options: ["Long options", "Short ATM options", "Futures", "Cash equities"],
    answer: 1,
    difficulty: "hard",
    exp: "Short ATM options near expiry can have very high gamma risk."
  },
  {
    q: "Vanna measures sensitivity to:",
    options: ["Delta vs volatility", "Theta change", "MTM", "Skew"],
    answer: 0,
    difficulty: "hard",
    exp: "Vanna measures how delta changes as volatility or underlying changes."
  },
  {
    q: "Volga measures:",
    options: ["Convexity of Vega", "Convexity of Delta", "Interest curve", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Volga (or Vomma) is the second derivative of option price with respect to volatility."
  },
  {
    q: "Risk reversal typically is:",
    options: ["Buy call, sell put", "Sell call, sell put", "Buy straddle", "Calendar"],
    answer: 0,
    difficulty: "hard",
    exp: "Risk reversal involves buying an OTM call and selling an OTM put (or vice versa)."
  },
  {
    q: "Butterfly spread is generally:",
    options: ["Directional", "Neutral", "High risk", "Naked"],
    answer: 1,
    difficulty: "hard",
    exp: "Butterfly is a limited-risk, limited-reward strategy used in low volatility expectations."
  },
  {
    q: "Deep OTM options usually have:",
    options: ["High gamma", "High theta", "High vega", "Low delta"],
    answer: 3,
    difficulty: "hard",
    exp: "Deep OTM options have very small delta (close to zero)."
  },
  {
    q: "Synthetic short stock is created by:",
    options: ["Long put + short call", "Long call + short put", "Short futures", "Short calendar"],
    answer: 0,
    difficulty: "hard",
    exp: "Long put + short call at same strike/expiry acts like a short position in the stock."
  },
  {
    q: "Calendar spread profits mainly from:",
    options: ["Volatility crush", "Time value difference", "Pure delta", "Skew only"],
    answer: 1,
    difficulty: "hard",
    exp: "Calendar spreads benefit from time decay differences between near and far expiries."
  },
  {
    q: "Theta is usually highest for:",
    options: ["ATM near expiry", "OTM long expiry", "ITM long expiry", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "At-the-money options close to expiry lose time value fastest."
  },
  {
    q: "Pin risk occurs near:",
    options: ["Expiry when price pins strike", "Dividend date", "STT change", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Pin risk happens when underlying hovers near the strike at expiry, making exercise/assignment uncertain."
  },
  {
    q: "Short gamma means:",
    options: ["Loss in big price moves", "Gain in big price moves", "No effect", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Short gamma loses money when the underlying moves sharply in either direction."
  },
  {
    q: "ITM option exercise leads to:",
    options: ["Assignment risk", "No effect", "Volatility drop", "No margin"],
    answer: 0,
    difficulty: "hard",
    exp: "ITM American options can be exercised or assigned, creating execution risk."
  },
  {
    q: "Change in interest rate primarily affects:",
    options: ["Rho", "Vega", "Theta", "Gamma"],
    answer: 0,
    difficulty: "hard",
    exp: "Rho measures option price sensitivity to interest rate changes."
  },
  {
    q: "Dynamic hedging mainly adjusts:",
    options: ["Delta", "Theta", "Implied volatility", "Gamma"],
    answer: 0,
    difficulty: "hard",
    exp: "Dynamic hedging involves rebalancing positions to keep delta at a target level."
  },
  {
    q: "Volatility skew means:",
    options: ["IV differs by strike", "IV always same", "Only expiry moves", "Random effect"],
    answer: 0,
    difficulty: "hard",
    exp: "Skew refers to implied volatility varying across strikes."
  },
  {
    q: "Forward pricing depends on:",
    options: ["Spot, interest, dividends", "STT only", "Brokerage", "Open interest"],
    answer: 0,
    difficulty: "hard",
    exp: "Forward/futures fair value is driven by spot plus cost of carry (interest, storage, dividends)."
  },
  {
    q: "Calendar arbitrage exploits:",
    options: ["Mispriced futures term", "Mispriced dividends", "Order book", "Settlement cycles"],
    answer: 0,
    difficulty: "hard",
    exp: "Calendar arbitrage trades mispricing between different maturities."
  },
  {
    q: "Short iron condor has risk which is:",
    options: ["Limited", "Unlimited", "Zero", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Iron condor is a limited-risk, limited-reward strategy."
  },
  {
    q: "Option replication often uses:",
    options: ["Put–call parity", "Only delta", "Only theta", "Only vega"],
    answer: 0,
    difficulty: "hard",
    exp: "Put–call parity can replicate stock or forward positions from options."
  },
  {
    q: "ITM American option value is:",
    options: ["At least intrinsic", "Below intrinsic", "Equal to zero", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "American options must trade at or above intrinsic value."
  },
  {
    q: "Variance swap is a product to trade:",
    options: ["Volatility", "Interest rate", "Dividends", "Margins"],
    answer: 0,
    difficulty: "hard",
    exp: "Variance swaps let traders take positions on realized volatility."
  },
  {
    q: "Futures fair value gap is mainly due to:",
    options: ["Cost of carry differences", "STT", "Tick size", "Price band"],
    answer: 0,
    difficulty: "hard",
    exp: "The gap between spot and futures is explained by the cost of carry model."
  },
  {
    q: "Greeks bucket risk into:",
    options: ["Delta/gamma/vega buckets", "Only delta", "Only theta", "Only volatility"],
    answer: 0,
    difficulty: "hard",
    exp: "Risk is often decomposed into delta, gamma, vega, etc. for management."
  },
  {
    q: "Long gamma position benefits from:",
    options: ["Big underlying moves", "Small moves only", "Only upward moves", "Only downward moves"],
    answer: 0,
    difficulty: "hard",
    exp: "Long gamma profits from large price movements in either direction."
  },
  {
    q: "Implied vs realized volatility arbitrage is called:",
    options: ["Volatility arbitrage", "Price arbitrage", "MTM arbitrage", "Spread arbitrage"],
    answer: 0,
    difficulty: "hard",
    exp: "Vol arbitrage trades the difference between implied and future realized volatility."
  },
  {
    q: "Short calendar spread risk comes from:",
    options: ["Volatility crush", "Long-term theta", "Interest", "Dividend"],
    answer: 0,
    difficulty: "hard",
    exp: "Short calendar can lose if implied volatility drops or if near-term options decay less than expected."
  },
  {
    q: "Vega neutrality is achieved by:",
    options: ["Offsetting vegas", "Offsetting deltas", "Offsetting gammas", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Vega-neutral portfolios hedge net volatility exposure."
  },
  {
    q: "Delta ≈ 1 usually means:",
    options: ["Deep ITM call", "Deep OTM call", "ATM call", "None"],
    answer: 0,
    difficulty: "hard",
    exp: "Deep in-the-money calls have delta close to 1."
  },
  {
    q: "Put delta is typically:",
    options: ["Positive", "Negative", "Zero", "Random"],
    answer: 1,
    difficulty: "hard",
    exp: "Put options have negative delta because they gain when the underlying falls."
  },
  {
    q: "Main difference between futures and forwards:",
    options: [
      "Futures are exchange-traded & standardized",
      "They are identical",
      "Both are OTC",
      "None"
    ],
    answer: 0,
    difficulty: "hard",
    exp: "Futures are standardized and traded on exchanges; forwards are OTC private contracts."
  },

  // ================= EXTRA 50 (Stock Market + Mutual Funds, difficulty: medium) =================
  {
    q: "What does IPO stand for?",
    options: ["Initial Public Offering", "Internal Price Order", "Indian Public Option", "Investment Premium Offer"],
    answer: 0,
    difficulty: "medium",
    exp: "IPO is the first time a company offers shares to the public."
  },
  {
    q: "Face value of a share represents:",
    options: ["Market value", "Book value", "Nominal value set by company", "Dividend value"],
    answer: 2,
    difficulty: "medium",
    exp: "Face value is the base value assigned by the company, not market-driven."
  },
  {
    q: "Market capitalization is calculated as:",
    options: ["Shares × Face value", "Shares × Market price", "Profit × PE ratio", "Dividend ÷ Yield"],
    answer: 1,
    difficulty: "medium",
    exp: "Market cap = total outstanding shares × current market price."
  },
  {
    q: "What is SIP in mutual funds?",
    options: ["Single Investment Plan", "Systematic Investment Plan", "Systematic Insurance Policy", "Standard Investment Plan"],
    answer: 1,
    difficulty: "medium",
    exp: "SIP allows periodic investments into mutual funds."
  },
  {
    q: "NAV in mutual funds stands for:",
    options: ["Net Absolute Value", "Net Asset Value", "New Annual Value", "Nominal Asset Variable"],
    answer: 1,
    difficulty: "medium",
    exp: "NAV is per-unit value of mutual fund assets minus liabilities."
  },
  {
    q: "Which order executes at the best available price?",
    options: ["Limit order", "Stop-loss order", "Market order", "After-market order"],
    answer: 2,
    difficulty: "medium",
    exp: "Market orders buy/sell immediately at best available price."
  },
  {
    q: "Blue-chip companies are known for:",
    options: ["High debt", "Low performance", "Stable operations & strong fundamentals", "Start-up nature"],
    answer: 2,
    difficulty: "medium",
    exp: "Blue-chip companies are large, stable industry leaders."
  },
  {
    q: "What is a DEMAT account used for?",
    options: ["Cash storage", "Holding securities electronically", "Storing crypto", "Tax filings"],
    answer: 1,
    difficulty: "medium",
    exp: "DEMAT holds shares, bonds, ETFs in electronic form."
  },
  {
    q: "Dividend yield is calculated as:",
    options: ["Dividend ÷ EPS", "Dividend ÷ Price", "Price ÷ Dividend", "Dividend × Margin"],
    answer: 1,
    difficulty: "medium",
    exp: "Dividend yield = dividend per share ÷ market price per share."
  },
  {
    q: "P/E Ratio measures:",
    options: ["Price to earnings", "Earnings to price", "Profit to equity", "Price to expense"],
    answer: 0,
    difficulty: "medium",
    exp: "P/E indicates how much investors pay per rupee of earnings."
  },
  {
    q: "A mutual fund with lowest risk is usually:",
    options: ["Small-cap fund", "Debt liquid fund", "Mid-cap fund", "Sector fund"],
    answer: 1,
    difficulty: "medium",
    exp: "Liquid debt funds carry the lowest market risk."
  },
  {
    q: "Which corporate action increases number of shares but reduces price proportionally?",
    options: ["Buyback", "Bonus issue", "Dividend", "Rights issue"],
    answer: 1,
    difficulty: "medium",
    exp: "Bonus shares increase share count without changing company value."
  },
  {
    q: "Which corporate action reduces the number of shares?",
    options: ["Stock split", "Bonus issue", "Buyback", "Dividend"],
    answer: 2,
    difficulty: "medium",
    exp: "Buyback reduces outstanding shares."
  },
  {
    q: "What is an ETF?",
    options: ["Electronic Trading Fund", "Exchange Traded Fund", "Equity Term Fund", "External Trading Fund"],
    answer: 1,
    difficulty: "medium",
    exp: "ETF is a fund traded like a stock on exchanges."
  },
  {
    q: "Which mutual fund primarily invests in government securities?",
    options: ["Equity funds", "ELSS", "Gilt funds", "Thematic funds"],
    answer: 2,
    difficulty: "medium",
    exp: "Gilt funds invest in government bonds with low credit risk."
  },
  {
    q: "Circuit limits are used to:",
    options: ["Increase volume", "Reduce brokerage", "Control excessive volatility", "Increase leverage"],
    answer: 2,
    difficulty: "medium",
    exp: "Circuit breakers halt trading to prevent extreme price swings."
  },
  {
    q: "What is the full form of AMC?",
    options: ["Asset Management Company", "Annual Market Cap", "Account Management Charges", "Automated Margin Calculator"],
    answer: 0,
    difficulty: "medium",
    exp: "AMC manages mutual fund schemes."
  },
  {
    q: "Small-cap stocks are typically:",
    options: ["Largest companies", "Mid-sized companies", "High risk, high return", "Government companies"],
    answer: 2,
    difficulty: "medium",
    exp: "Small caps are high risk but can generate high returns."
  },
  {
    q: "NAV of mutual fund changes:",
    options: ["Once per week", "Once per day", "Every minute", "Every second"],
    answer: 1,
    difficulty: "medium",
    exp: "Mutual fund NAV is calculated once at end of day."
  },
  {
    q: "What is 'AUM' in mutual funds?",
    options: ["Assets Under Management", "Annual Utility Margin", "Asset Unit Measurement", "Amount Until Maturity"],
    answer: 0,
    difficulty: "medium",
    exp: "AUM is total value of assets managed by a fund."
  },
  {
    q: "Rights issue allows shareholders to:",
    options: ["Sell bonus shares", "Buy more shares at discount", "Exit company", "Convert equity to debt"],
    answer: 1,
    difficulty: "medium",
    exp: "Rights issues give shareholders discounted purchase rights."
  },
  {
    q: "Which market handles already issued securities?",
    options: ["Primary market", "Secondary market", "Debt market", "Derivatives market"],
    answer: 1,
    difficulty: "medium",
    exp: "Secondary market is where shares are traded after listing."
  },
  {
    q: "A company’s net worth equals:",
    options: ["Assets − Liabilities", "Assets + Liabilities", "Revenue − Expenses", "Profit × EPS"],
    answer: 0,
    difficulty: "medium",
    exp: "Net worth = shareholder equity = assets − liabilities."
  },
  {
    q: "Which fund type gives tax benefit under section 80C?",
    options: ["Gilt funds", "ELSS funds", "Liquid funds", "Sectoral funds"],
    answer: 1,
    difficulty: "medium",
    exp: "Equity Linked Savings Scheme (ELSS) offers 80C benefits."
  },
  {
    q: "Beta of a stock measures:",
    options: ["Volatility vs market", "Debt", "Dividend growth", "Liquidity"],
    answer: 0,
    difficulty: "medium",
    exp: "Beta represents a stock’s sensitivity to market movements."
  },
  {
    q: "Diversification helps primarily to:",
    options: ["Increase risk", "Reduce unsystematic risk", "Reduce tax", "Increase brokerage"],
    answer: 1,
    difficulty: "medium",
    exp: "Diversification reduces company-specific (unsystematic) risk."
  },
  {
    q: "Which indicator shows momentum?",
    options: ["RSI", "PE ratio", "EPS", "Face value"],
    answer: 0,
    difficulty: "medium",
    exp: "RSI is a momentum oscillator."
  },
  {
    q: "Blue chip companies generally pay:",
    options: ["No dividends", "Irregular dividends", "Stable dividends", "High risk dividends"],
    answer: 2,
    difficulty: "medium",
    exp: "Blue-chips are known for consistent performance and stable dividends."
  },
  {
    q: "Which is a hybrid mutual fund?",
    options: ["Mid-cap fund", "Balanced fund", "Gilt fund", "Sectoral fund"],
    answer: 1,
    difficulty: "medium",
    exp: "Hybrid funds invest in both equity and debt."
  },
  {
    q: "In stock market, liquidity means:",
    options: ["High price", "Low tax", "Ease of buying/selling", "More dividends"],
    answer: 2,
    difficulty: "medium",
    exp: "Liquidity refers to how easily an asset can be bought or sold."
  },
  {
    q: "Stamp duty is charged when:",
    options: ["Buying shares", "Selling shares", "Holding shares", "Receiving dividends"],
    answer: 0,
    difficulty: "medium",
    exp: "Stamp duty is charged only on the buy side in India."
  },
  {
    q: "Mutual fund expense ratio represents:",
    options: ["Fund return", "Brokerage", "Annual management cost", "Exit load"],
    answer: 2,
    difficulty: "medium",
    exp: "Expense ratio is the annual percentage charged by the AMC."
  },
  {
    q: "Which is the least diversified?",
    options: ["Flexi-cap fund", "Large-cap fund", "Sector fund", "Index fund"],
    answer: 2,
    difficulty: "medium",
    exp: "Sector funds invest in only one industry, hence least diversified."
  },
  {
    q: "Redemption in mutual funds means:",
    options: ["Buying units", "Selling units back to fund", "Switching funds", "Bonus units"],
    answer: 1,
    difficulty: "medium",
    exp: "Redemption means exiting by selling fund units."
  },
  {
    q: "Nifty 50 represents:",
    options: ["50 largest companies", "50 government companies", "50 foreign companies", "50 IPO companies"],
    answer: 0,
    difficulty: "medium",
    exp: "Nifty 50 tracks 50 major listed companies."
  },
  {
    q: "Stock split means:",
    options: ["Shares merge", "Shares divide", "Company delists", "Company merges"],
    answer: 1,
    difficulty: "medium",
    exp: "Stock split increases the number of shares while reducing price proportionately."
  },
  {
    q: "Which fund is highest risk?",
    options: ["Liquid fund", "Large-cap fund", "Small-cap fund", "Hybrid fund"],
    answer: 2,
    difficulty: "medium",
    exp: "Small-cap funds carry the highest volatility."
  },
  {
    q: "IPO price band means:",
    options: ["Range of possible listing prices", "Range within which IPO is offered", "Minimum returns", "Maximum dividend"],
    answer: 1,
    difficulty: "medium",
    exp: "Companies set a price range within which investors can bid."
  },
  {
    q: "Listing day in IPO means:",
    options: ["IPO opens", "IPO closes", "Shares start trading on exchange", "Share buyback"],
    answer: 2,
    difficulty: "medium",
    exp: "Listing day is when shares are first traded on the stock exchange."
  },
  {
    q: "Cash market refers to:",
    options: ["Futures", "Options", "Spot trading of shares", "Only debt"],
    answer: 2,
    difficulty: "medium",
    exp: "Cash/spot market is for direct buying/selling of shares."
  },
  {
    q: "Which is a credit risk for debt funds?",
    options: ["Government default", "Private issuer default", "Equity price fall", "IPO failure"],
    answer: 1,
    difficulty: "medium",
    exp: "Debt funds carry risk of issuer not repaying."
  },
  {
    q: "Exit load is charged when:",
    options: ["Buying units", "Selling units before lock-in", "Switching funds", "Missing SIP"],
    answer: 1,
    difficulty: "medium",
    exp: "Exit load discourages early withdrawal."
  },
  {
    q: "Equity fund returns are generally:",
    options: ["Guaranteed", "Market-linked", "Fixed", "Government-provided"],
    answer: 1,
    difficulty: "medium",
    exp: "Equity mutual funds deliver market-linked returns."
  },
  {
    q: "Sharpe ratio measures:",
    options: ["Return per unit risk", "Only returns", "Fund cost", "Fund size"],
    answer: 0,
    difficulty: "medium",
    exp: "Sharpe ratio = risk-adjusted performance measure."
  },
  {
    q: "A company declaring dividend must have:",
    options: ["Net profit", "Board approval", "Govt order", "Tax notice"],
    answer: 1,
    difficulty: "medium",
    exp: "Dividend declarations require board approval."
  },
  {
    q: "ELSS lock-in period is:",
    options: ["1 year", "2 years", "3 years", "5 years"],
    answer: 2,
    difficulty: "medium",
    exp: "ELSS funds have a mandatory 3-year lock-in."
  },
  {
    q: "Which market deals with newly issued shares?",
    options: ["Primary market", "Secondary market", "Derivatives market", "Commodity market"],
    answer: 0,
    difficulty: "medium",
    exp: "Primary market handles fresh issuances like IPOs and rights."
  },
  {
    q: "Holding period return measures:",
    options: ["Tax", "Risk", "Total return over period", "EPS"],
    answer: 2,
    difficulty: "medium",
    exp: "HPR is total return earned during a holding period."
  },
  {
    q: "Mutual fund KYC requires:",
    options: ["Aadhaar & PAN", "Only mobile", "Only email", "No documents"],
    answer: 0,
    difficulty: "medium",
    exp: "KYC is mandatory for mutual fund investments."
  },
  {
    q: "Index fund objective is to:",
    options: ["Beat the market", "Replicate an index", "Guarantee high returns", "Increase tax"],
    answer: 1,
    difficulty: "medium",
    exp: "Index funds passively track benchmark indices."
  }
];
