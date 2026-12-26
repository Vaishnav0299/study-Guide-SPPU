(window.NOTES=window.NOTES||{}).bi=String.raw`
@ 1
Business intelligence (BI) turns company data into facts that managers can act on.
> Sources > ETL > Data warehouse > OLAP and mining > Dashboards > Decision
**Data, information, knowledge.** "500" is data. "500 units sold in Pune in May" is information. "Sales rise before the monsoon, so stock early" is knowledge.
**Decision support system (DSS).** Helps a manager compare choices with data and models. BI supplies the facts; a DSS helps to test "what if".
**Simon's process.** Intelligence (find the problem), design (list options), choice (pick one), implementation (do it).
@ 2
A **model** is a simplified picture of part of the business, built for a purpose.
**Logical structures.** An ontology defines concepts and their relations; a frame is a record with slots, such as Customer with name and segment.
**Graph structures.** BPMN draws a process with events, tasks, gateways and flows.
**Probabilistic structures** handle uncertainty. **Analytical structures** use equations.
**Quality.** A good model is correct, relevant, clear, economical and comparable.
@ 3
**ETL.** Extract from sources, transform to one clean standard, load into the warehouse.
**Change data capture.** Take only the rows that changed, not the whole table.
**Lookup.** Fetch a matching value from a reference table, for example turning a city code into a key.
**Data mart.** A small warehouse for one department. **Cube.** Measures summarized by dimensions such as time, place and product.
**Dashboard.** Key figures on one screen, chosen for one kind of user.
@ 4
Real data is incomplete, noisy and in mixed scales, so it is prepared before mining.
> Validate > Transform > Reduce > Explore
**Reduction.** Sampling cuts rows. Feature selection keeps some original columns. PCA makes new combined columns.
**Discretization.** Turns numbers into ranges: age 34 becomes "30 to 40".
**Exploration.** One variable (univariate), two (bivariate) or many (multivariate).
@ 5
**Regression** predicts a number; **classification** predicts a class; **clustering** finds groups without labels; **association rules** find items that go together.
**Apriori.** Keep only itemsets with enough support, and grow them one item at a time.
**Bayes.** Update a prior belief with evidence. **Logistic regression.** Gives a probability between 0 and 1.
@ 6
**Where BI is used.** Education, healthcare, logistics, CRM, banking, telecom and manufacturing.
**Trends.** Cloud BI (rent, do not buy), mobile BI (decide anywhere), location analytics (where), and social data (what customers say).
**Issues.** Privacy, data ownership, security, cost and the skills to read the results properly.
? 5 | 1 | In-Sem 2024: 5 | Explain data, information and knowledge in the context of BI.
> Data > add context > Information > add experience > Knowledge > Decision
| Level | Meaning | Example
| Data | Raw facts | 1200, Pune, May
| Information | Organized, with context | Pune sold 1,200 ACs in May, up 40%
| Knowledge | Understanding used to act | Sales rise with heat, so stock in April
- **BI's role:** databases hold data; ETL and reports turn it into information; mining and analysis reveal knowledge.
- Volume falls and value rises at each step.
- Knowledge may be explicit (rules, documents) or tacit (experience).
? 5 | 1 | In-Sem 2024: 5 | Analyse a business scenario and show how BI tasks support strategic decisions.
**Scenario:** a supermarket chain sees falling profit in 10 of its 50 stores.
| BI task | Use | Finding
| Reporting | Profit by store | Ten weak stores
| OLAP drill-down | By product and month | Loss comes from fresh food
| Data mining | Basket and demand analysis | Overstock on weekdays
| Prediction | Forecast demand | 15% less needed Monday to Thursday
| Monitoring | Dashboard of waste | Track improvement
**Strategic decision:** change to demand-based ordering and local suppliers, then extend it to all stores.
**Conclusion:** BI moves managers from "what happened" to "what should we do". The figures here are illustrative.
? 5 | 1 | In-Sem 2024: 5 | Evaluate the goals of BI and its future trends.
**Goals**
- Give one trusted version of the facts.
- Support faster, better decisions.
- Monitor performance through KPIs.
- Find problems, risks and opportunities early.
- Improve efficiency and customer service.
**Future trends**
- **Self-service BI:** users build their own reports.
- **AI-assisted analytics:** automatic insights and natural language questions.
- **Cloud and mobile BI.**
- **Real-time and embedded BI** inside daily applications.
- **Data governance and privacy.**
**Evaluation:** the goals are met only if data quality is good and people use the results.
? 5 | 1 | In-Sem 2024: 5 | Explain the connection between BI and decision support systems.
A **DSS** is an interactive system that helps people make semi-structured decisions using data and models. **BI** grew out of DSS and adds warehousing, mining and dashboards.
| Point | DSS | BI
| Focus | A specific decision | Whole organization
| Data | Any source | Mainly the warehouse
| Strength | Models, what-if analysis | Reports, trends, mining
| Users | Analysts, managers | All levels
**Connection:** BI feeds clean data to the DSS; both serve Simon's phases.
> Intelligence: BI reports > Design: models > Choice: what-if > Implementation: monitor by BI
**Example:** BI shows late deliveries; a DSS compares opening a new depot with hiring vehicles.
? 5 | 1 | In-Sem 2024: 5 | Propose a BI architecture for a specific industry and justify it.
**Industry: hospital group**
> Patient records, lab, billing > ETL > Data warehouse > Marts: clinical, finance > OLAP and ML > Dashboards
| Component | Choice | Reason
| ETL | Nightly, with hourly bed data | Beds change quickly
| Warehouse | Central star schema | One view of each patient
| Marts | Clinical, finance | Speed and access control
| Analytics | Readmission prediction | Prevents costly returns
| Front end | Role-based dashboards | Doctors and managers need different views
| Security | Encryption, masking, audit | Health data is sensitive
**Justification:** one trusted source, private data protected, and it can grow as hospitals join.
? 5 | 1 | In-Sem 2024: 5 | Assess how BI affects decision making in organizations.
**Positive effects**
- Decisions rest on evidence, not only on intuition.
- Faster, since reports are ready at once.
- All departments use the same figures.
- Forecasts allow action before a problem grows.
- Clear KPIs show who is responsible.
**Negative effects or limits**
- Poor data gives confident but wrong decisions.
- Too many reports cause overload.
- Cost, training and resistance to change.
- Over-reliance on numbers can hide context.
**Example:** a retailer uses weekly dashboards to stop a weak promotion after days, not months.
**Assessment:** strong benefit when paired with data quality and human judgement.
? 5 | 2 | In-Sem 2024: 5 | How are logical structures such as ontologies and frames used in BI modelling?
**Ontology:** a formal description of concepts, their properties, relations and rules in a domain.
- Example: Customer "places" Order; Order "contains" Product; GoldCustomer "is a" Customer.
- Use: gives all departments one meaning for terms, joins data from many systems and allows reasoning.
**Frame:** a structure with slots and values that describes one object or class.
| Slot | Value
| Frame | Customer
| Name | Asha
| Segment | Gold (default: Regular)
| Discount | If Gold then 10%
- Frames inherit slots from parent frames and may hold defaults and procedures.
**Difference:** an ontology describes a whole domain; a frame describes one concept.
? 5 | 2 | In-Sem 2024: 5 | Identify the key components of model building in BI.
> Define goal > Select data > Choose model type > Build > Assess > Deploy > Monitor
- **Business goal:** the question to answer, and success measure.
- **Domain knowledge:** facts and rules from experts.
- **Data:** relevant, clean, with training and test parts.
- **Model structure:** logical, graph, probabilistic or analytical.
- **Variables and parameters:** inputs, target and estimated values.
- **Assumptions:** what is simplified.
- **Assessment:** accuracy, fit and usefulness.
**Example:** to predict churn, use usage and complaint data, a logistic model and recall as the measure.
? 5 | 2 | In-Sem 2024: 5 | Use BPMN to model a complex business process.
**Case:** online order handling.
> Start: order received > Check stock > Gateway: in stock? > Take payment > Gateway: paid? > Pack > Ship > End
- **Not in stock:** order from supplier, then return to "Check stock".
- **Payment fails:** inform customer, end the order.
- **Parallel gateway:** after payment, pack goods and send the invoice at the same time; both must finish before shipping.
| BPMN element | Symbol | In this case
| Event | Circle | Order received, order closed
| Activity | Rounded rectangle | Check stock, pack
| Gateway | Diamond | In stock? Paid?
| Sequence flow | Solid arrow | Order of steps
| Message flow | Dashed arrow | Notice to customer
| Pool and lanes | Boxes | Customer; Sales, Warehouse, Finance
Draw one pool for the shop with three lanes and a second pool for the customer.
? 5 | 2 | In-Sem 2024: 5 | Discuss the significance of graph structures, especially BPMN, in BI modelling.
A graph has nodes joined by edges, which suits things that are connected: process steps, networks and hierarchies.
**BPMN** is a standard graph notation for business processes. Nodes are events, activities and gateways; edges are flows.
**Significance**
- One picture understood by managers and developers.
- Shows who does what, through lanes.
- Reveals delays, loops and repeated work.
- Can be executed by workflow engines.
- Gives points where KPIs, such as waiting time, are measured.
- Can be compared with real logs in process mining.
**Example:** a loan process model shows that 60% of time is spent waiting at document checking (illustrative figure).
? 5 | 2 | In-Sem 2024: 5 | Describe the factors that contribute to the quality of BI models.
- **Correctness:** follows syntax rules and matches reality.
- **Relevance:** holds what the goal needs and nothing else.
- **Economic efficiency:** benefit is greater than the cost of building it.
- **Clarity:** easy for users to read.
- **Comparability:** uses common rules, so models can be compared.
- **Systematic design:** fits with related models, such as data and process.
- **For analytical models:** accuracy, generalization, robustness and explainability.
- **Data quality:** complete, consistent and recent input.
**Example:** a churn model with 95% training accuracy but 60% test accuracy has poor quality because it overfits.
? 5 | 2 | In-Sem 2024: 5 | Develop a model presentation for a hypothetical business scenario and justify it.
**Scenario:** a telecom firm has a churn model; the audience is the marketing head.
| Part | Content | Reason
| Headline | "1 in 5 customers may leave" | Conclusion first
| Chart | Bar of churn by plan type | Easy comparison
| Drivers | Top three causes | Shows where to act
| Accuracy | "Finds 8 of 10 leavers" | Plain words, not AUC
| Limits | Trained on 12 months | Honest about risk
| Action | Offer to 5,000 customers | Leads to a decision
**Design choices:** one message per slide, few colours, no formulas, technical details in an appendix.
**Justification:** managers need meaning and action; analysts can study the appendix. Figures are illustrative.
? 8 | 3 | End-Sem 2024: 8 | Evaluate how data duplication affects the performance and efficiency of a data warehouse.
**Data duplication** means the same real-world fact is stored more than once, for example "R. Patil" and "Rahul Patil" with the same phone.
**Causes:** many source systems, no common key, repeated loads after failure, typing differences.
| Area | Effect
| Storage | More disk, backup and cost
| Query speed | More rows to scan and join
| ETL time | Longer loads, larger indexes
| Accuracy | Sales and customers counted twice
| Trust | Departments report different totals
| Decisions | Wrong budget, repeated mail to one customer
**Example:** 1,000,000 customers with 8% duplicates give 80,000 extra rows. If each joins to 20 sales rows, 1.6 million false rows can appear.
**Prevention and cure**
- Business keys plus surrogate keys.
- Fuzzy matching and merge into one golden record.
- Unique constraints and idempotent loads (update or insert).
- Master data management and profiling before each load.
**Useful duplication:** star schemas repeat some values, and summary tables or replicas store data twice on purpose to speed up queries. This is controlled and documented.
**Evaluation:** uncontrolled duplication harms speed and truth; planned redundancy trades storage for speed.
? 5 | 3 | End-Sem 2024: 5 | Explain ETL architecture in the context of BI.
> Sources > Extract > Staging area > Transform > Load > Warehouse > BI tools
- **Extract:** read from databases, files and APIs; full or incremental, with little load on the source.
- **Staging:** temporary area that separates the source from the warehouse and allows restart.
- **Transform:** clean, standardize formats, remove duplicates, look up keys, calculate and aggregate.
- **Load:** initial (all history) or incremental (changes only); dimensions first, then facts.
**Support:** scheduling, error logs, metadata.
**Example:** sales in rupees and dollars are converted to rupees and loaded each night.
**ELT** loads first and transforms inside a powerful cloud warehouse.
? 9 | 3 |  | Explain change data capture and its importance in data provisioning.
**Change data capture (CDC)** finds and moves only the rows inserted, updated or deleted in the source since the last load.
**Need:** copying a full table every night is slow, loads the source and gives old reports.
| Method | How | Good | Weak
| Timestamp | last_updated > last run | Simple | Misses deletes
| Trigger | Trigger writes to a change table | Complete | Slows the source
| Snapshot compare | Old copy against new | Works anywhere | Heavy on large tables
| Log-based | Reads the database log | Little impact, near real time | Needs special access
> Source commits > Log reader > Change events > Queue or staging > Merge into warehouse > Dashboard
**Example of change events**
| Operation | Customer | Old city | New city | Time
| Insert | 103 | none | Pune | 10:02
| Update | 101 | Pune | Nashik | 10:05
| Delete | 099 | Mumbai | none | 10:09
**Saving:** of 10 million accounts only 50,000 change in a day, so CDC moves 0.5% of the rows.
**Importance in data provisioning**
- Short load time and little network use.
- Near-real-time reports.
- Low effect on the live system.
- History of old and new values, useful for audit.
- Keeps several systems in step.
**Challenges:** events out of order, repeated events, change of table structure, first full load still needed.
**Solutions:** log sequence numbers, idempotent merge, schema registry.
**Tools:** Debezium with Kafka, Oracle GoldenGate, SQL Server CDC.
For 5 marks, give the definition, four methods and the importance.
? 8 | 3 | End-Sem 2024: 8 | Analyse the role of lookups in the ETL transformation process.
A **lookup** searches a reference table for a value that matches the incoming row and returns related data.
> Incoming row > Search by business key > Found: add value > Not found: insert, default or reject
**Example:** sales row (C101, P7, 2 units).
| Customer code | Customer key | City
| C101 | 5001 | Pune
| C102 | 5002 | Nashik
The lookup replaces C101 with surrogate key 5001 before the fact is loaded.
**Roles**
- **Surrogate keys:** connect facts to dimensions.
- **Enrichment:** add city or category.
- **Validation:** check that a product code exists.
- **Decoding:** "M" becomes "Male".
- **Change detection:** find whether a row is new or changed (slowly changing dimensions).
**Types**
- **Cached:** table held in memory; fast for small, stable tables.
- **Uncached:** queries the database each time; slow but current.
- **Dynamic cache:** updated as new rows are inserted.
**Performance:** index the lookup column, fetch only needed columns, filter old rows, and use a join when the table is very large.
**Missing match:** use an "Unknown" row (key −1), create a placeholder for a late dimension, or send the row to an error table.
**Analysis:** lookups give consistency and integrity, but a badly designed one is a common bottleneck of ETL.
? 5 | 3 | End-Sem 2024: 5 | Create a simplified data mart and explain its purpose.
A **data mart** is a small, subject-oriented part of a warehouse for one department.
**Sales data mart, star schema**
| Table | Columns
| Fact_Sales | date_key, product_key, store_key, quantity, amount
| Dim_Date | date_key, day, month, year
| Dim_Product | product_key, name, category
| Dim_Store | store_key, city, state
Draw Fact_Sales in the centre, linked to the three dimensions.
**Example query:** total amount by category and month for Pune stores.
**Purpose:** faster queries, easier to understand, controlled access, quick and cheap to build.
**Types:** dependent (from the warehouse), independent (from sources), hybrid.
? 5 | 3 | End-Sem 2024: 5 | Describe data quality, data profiling and data enrichment in data provisioning.
**Data provisioning** makes the right data available to BI in the right form.
**Data quality:** fitness for use. Dimensions: accuracy, completeness, consistency, timeliness, uniqueness, validity.
**Data profiling:** examining the source before use.
- Counts nulls, distinct values, ranges and patterns.
- Example: 7% of phone numbers do not have 10 digits.
**Data enrichment:** adding useful data from other sources.
- Example: add city and income band from a PIN code.
> Profile: find problems > Improve quality: fix > Enrich: add value > Load
? 8 | 4 | End-Sem 2024: 8 | Evaluate the effectiveness of data discretization methods for interpretability.
**Discretization** converts a continuous attribute into a few intervals, such as age into young, middle and senior.
**Example data:** 4, 8, 15, 21, 21, 24, 25, 28, 34 in three bins.
- **Equal width:** width = (34 − 4)/3 = 10. Bins: {4, 8}, {15, 21, 21}, {24, 25, 28, 34}.
- **Equal frequency:** three each: {4, 8, 15}, {21, 21, 24}, {25, 28, 34}.
| Method | Idea | Strength | Weakness
| Equal width | Same range | Very easy to explain | Distorted by outliers
| Equal frequency | Same count | Balanced | Odd limits, may split equal values
| Clustering | Natural groups | Follows the data | Limits harder to explain
| Entropy or decision tree | Best split for a class | Good for prediction | Needs a target
| Chi-merge | Join similar intervals | Statistical basis | More computation
| Concept hierarchy | City → state → country | Matches business terms | Needs expert knowledge
**Effect on interpretability**
- Rules become readable: IF age is senior AND income is low THEN risk is high.
- Small noise is smoothed.
- Naive Bayes, decision trees and association rules use it easily.
- **Cost:** detail is lost; ages 39 and 41 may fall in different groups.
**Evaluation:** expert-defined or equal-width bins are easiest to explain; entropy-based bins usually predict better. Choose by purpose and check that results do not change greatly with the number of bins.
? 5 | 4 | End-Sem 2024: 5 | Explain the significance of data reduction for large datasets and sampling methods.
**Data reduction** gives a smaller data set that leads to nearly the same results.
**Significance:** less storage, faster mining, simpler models, less noise.
**Forms:** fewer rows (sampling), fewer columns (selection, PCA), fewer values (discretization).
**Sampling methods**
- **Simple random:** each row has an equal chance; with or without replacement.
- **Stratified:** sample each group in proportion, such as 2% from fraud and 2% from genuine; keeps rare classes.
- **Cluster:** choose whole groups, such as 5 of 100 branches.
- **Systematic:** every k-th row.
**Example:** 100,000 rows from 10 million may give almost the same average in far less time.
? 4 | 4 | End-Sem 2024: 4 | Identify types of data affected by noise and explain the impact on data quality.
**Noise** is random error or unwanted variation in values.
- **Numeric:** faulty sensor shows 500 °C.
- **Categorical:** wrong label or spelling, "Pnue".
- **Text:** typing errors and slang.
- **Image, audio, time series:** blur, hiss, spikes.
**Impact:** wrong averages, false outliers, weaker models, overfitting and poor decisions.
**Treatment:** binning, regression smoothing, clustering to find outliers, moving average.
? 8 | 4 | End-Sem 2024: 8 | Compare feature selection and PCA in applicability and limitations.
Both reduce the number of columns. **Feature selection** keeps some original features. **PCA** builds new features as combinations of all of them.
**Feature selection methods**
- **Filter:** rank by correlation or chi-square; fast.
- **Wrapper:** try subsets with a model, as in forward selection; accurate but slow.
- **Embedded:** chosen during training, as in Lasso.
**PCA steps**
> Standardize > Covariance matrix > Eigenvalues, eigenvectors > Keep top k > Project data
= Variance explained by component i = λi / Σλ
Example: eigenvalues 3, 1 give 75% and 25%, so one component keeps 75%.
| Point | Feature selection | PCA
| Output | Original features | New components
| Meaning | Easy to explain | Hard to explain
| Uses target | Often | No
| Data type | Any | Numeric, scaled
| Correlated features | Keeps one | Combines them
| Future data | Collect fewer columns | Still needs all columns
| Best when | Explanation is required | Many correlated variables
**Limitations**
- **Selection:** may miss features that work only together; wrapper is costly.
- **PCA:** only linear relations, sensitive to scale and outliers, and high variance does not always mean useful for the target.
**Application:** a bank that must explain a loan refusal uses feature selection. Image compression or gene data with thousands of correlated columns suits PCA.
? 5 | 4 | End-Sem 2024: 5 | Differentiate between univariate, bivariate and multivariate analysis.
| Point | Univariate | Bivariate | Multivariate
| Variables | One | Two | Three or more
| Aim | Describe | Find a relation | Find joint patterns
| Statistics | Mean, median, SD | Correlation, chi-square | Multiple regression, PCA
| Plots | Histogram, boxplot | Scatter, grouped bar | Pair plot, heat map
| Example | Income distribution | Income and spending | Income, age, city and spending
**Order of work:** first univariate, to know each variable; then pairs; then the whole.
**Caution:** correlation between two variables may come from a third, which multivariate analysis can reveal.
? 4 | 4 | End-Sem 2024: 4 | Discuss the importance of data exploration.
- Shows shape, centre and spread of each variable.
- Finds missing values, errors and outliers before modelling.
- Reveals relations and useful features.
- Checks model assumptions, such as linearity.
- Suggests which model and transformation to use.
**Place in the pipeline:** Collect → clean → **explore** → model → report.
**Example:** a histogram of income skewed to the right suggests a log transform before regression.
Without it, errors reach the model unnoticed.
? 9 | 5 | End-Sem 2024: 9 | Apply Apriori to nine transactions with minimum support count 2 and minimum confidence 60%.
**Data:** T1: I1 I2 I5; T2: I2 I4; T3: I2 I3; T4: I1 I2 I4; T5: I1 I3; T6: I2 I3; T7: I1 I3; T8: I1 I2 I3 I5; T9: I1 I2 I3. (The printed 11 to 15 are items I1 to I5.)
**Step 1, single items (all ≥ 2)**
| I1 | I2 | I3 | I4 | I5
| 6 | 7 | 6 | 2 | 2
**Step 2, pairs**
| Pair | Count | Keep?
| I1 I2 | 4 | Yes
| I1 I3 | 4 | Yes
| I1 I4 | 1 | No
| I1 I5 | 2 | Yes
| I2 I3 | 4 | Yes
| I2 I4 | 2 | Yes
| I2 I5 | 2 | Yes
| I3 I4 | 0 | No
| I3 I5 | 1 | No
| I4 I5 | 0 | No
**Step 3, triples:** {I1, I2, I3} = 2 and {I1, I2, I5} = 2 are frequent. Others are pruned because a pair inside them is rare.
**Step 4:** {I1, I2, I3, I5} is pruned because {I3, I5} is rare. Stop.
**Rules from {I1, I2, I5}** (support 2)
| Rule | Confidence | 60%?
| I1, I2 → I5 | 2/4 = 50% | No
| I1, I5 → I2 | 2/2 = 100% | Yes
| I2, I5 → I1 | 2/2 = 100% | Yes
| I1 → I2, I5 | 2/6 = 33% | No
| I2 → I1, I5 | 2/7 = 29% | No
| I5 → I1, I2 | 2/2 = 100% | Yes
**Rules from {I1, I2, I3}:** the best confidence is 2/4 = 50%, so none qualifies.
**Rules from pairs that qualify:** I1 → I2 (4/6 = 67%), I1 → I3 (67%), I3 → I1 (67%), I3 → I2 (67%), I5 → I1 (100%), I5 → I2 (100%), I4 → I2 (100%). I2 → I1 and I2 → I3 give 4/7 = 57% and fail.
**Conclusion:** customers who buy I5 always buy I1 and I2.
? 9 | 5 | End-Sem 2024: 9 | Explain logistic regression with an example using relevant variables and data.
**Logistic regression** estimates the probability that an observation belongs to a class, using a sigmoid on a linear score.
= z = b0 + b1x1 + b2x2 ; p = 1 / (1 + e^−z)
= log( p / (1 − p) ) = z
**Why not linear regression?** A straight line can give values below 0 or above 1.
**Example, loan default.** x1 = debt-to-income ratio (%), x2 = late payments. Suppose training gives:
= z = −4 + 0.05·x1 + 0.8·x2
| Customer | Ratio | Late payments | z | p | Class at 0.5
| A | 20 | 0 | −3.0 | 0.05 | Will repay
| B | 40 | 2 | −0.4 | 0.40 | Will repay
| C | 60 | 3 | 1.4 | 0.80 | Will default
**Meaning of a coefficient:** e^0.8 = 2.23, so each extra late payment multiplies the odds of default by about 2.2.
**Fitting:** choose coefficients that maximize the likelihood, that is, minimize log loss:
= L = − Σ [ y log p + (1 − y) log(1 − p) ]
**Threshold:** a cautious bank may use 0.3; customer B would then be refused.
**Evaluation:** confusion matrix, precision, recall, ROC and AUC.
**Assumptions:** independent observations, linear relation with the log-odds, little correlation between inputs.
**Types:** binary, multinomial, ordinal.
**Advantages:** simple, fast, explainable. **Limits:** a linear boundary, sensitive to outliers.
Draw the S-curve with the 0.5 threshold.
? 5 | 5 | End-Sem 2024: 5 | Define Bayesian methods and logistic regression for classification.
**Bayesian methods** use Bayes' theorem to find the most probable class.
= P(C given X) = P(X given C) · P(C) / P(X)
- **Naive Bayes** assumes features are independent within a class.
- Example: P(spam) = 0.4, "free" appears in 50% of spam and 5% of normal mail. P(spam given "free") = 0.20 / (0.20 + 0.03) = 0.87.
**Logistic regression** models the class probability directly.
= p = 1 / (1 + e^−(b0 + b1x))
| Naive Bayes | Logistic regression
| Generative | Discriminative
| Works with little data | Needs more data
| Assumes independence | Allows some correlation
? 4 | 5 | End-Sem 2024: 4 | List and explain the measures used to evaluate regression models.
- **MAE** = (1/n) Σ|y − ŷ|: average error in original units.
- **MSE** = (1/n) Σ(y − ŷ)²: punishes large errors.
- **RMSE** = √MSE: same units as y.
- **R²** = 1 − SSres / SStot: share of variation explained; 1 is perfect.
- **Adjusted R²:** penalizes useless variables.
**Example:** true 3, 5 and predicted 2, 7: MAE = 1.5, MSE = 2.5, RMSE = 1.58.
Also check that residuals show no pattern.
? 5 | 5 | End-Sem 2024: 5 | Discuss the principles underlying the Apriori algorithm.
- **Support** = share of transactions with the itemset; **confidence** = support(X and Y) / support(X).
- **Apriori property:** all subsets of a frequent itemset are frequent. So if {milk} is rare, {milk, bread} must be rare.
- **Level-wise search:** frequent k-itemsets create candidates of size k + 1.
- **Join and prune:** join sets that share items, then remove any with a rare subset.
- **Rule generation:** split each frequent set and keep rules above minimum confidence.
> Scan > Frequent 1-sets > Join > Prune > Count > Repeat > Rules
**Limits:** many scans and candidates. **Improvements:** hashing, partitioning, FP-Growth.
? 4 | 5 | End-Sem 2024: 4 | Define hierarchical clustering and describe its characteristics.
Hierarchical clustering builds a tree of clusters, shown as a **dendrogram**.
- **Agglomerative:** starts with single points and merges the closest.
- **Divisive:** starts with one cluster and splits it.
- **Linkage:** single (nearest), complete (farthest), average, Ward.
**Characteristics:** no need to fix K first; cut the tree at any height; a merge cannot be undone; costly for large data.
**Example:** 1, 2, 6, 7 merge as {1, 2} and {6, 7}, then join.
? 9 | 6 | End-Sem 2024: 9 | Evaluate the benefits and challenges of integrating cloud computing with BI.
**Cloud BI** delivers storage, analytics and dashboards as online services paid for by use. Examples: Power BI Service, Tableau Cloud, BigQuery, Snowflake.
> Sources > Cloud ETL > Cloud warehouse > BI service > Browser or mobile
**Models:** SaaS (ready BI tool), PaaS (platform to build on), IaaS (rented servers); public, private or hybrid.
| Benefit | Explanation
| Lower starting cost | No servers to buy
| Elastic scaling | More power at month end, less later
| Fast start | Days, not months
| Access anywhere | Web and mobile
| Automatic updates | New features and patches
| Easy sharing | One live dashboard for all
| Backup | Copies in several places
| Challenge | Response
| Security and privacy | Encryption, access control, audit
| Law on data location | Choose the region, hybrid cloud
| Internet dependence | Local cache, second link
| Vendor lock-in | Open formats, exit plan
| Moving old data | Migrate in stages
| Rising bills | Budgets, usage alerts
| Integration with old systems | Connectors, APIs
**Example:** a clothing brand with 40 stores moves to cloud BI. It doubles capacity for the festival season, and store managers see stock on phones; salary data stays on a private server.
**Evaluation:** small and growing firms gain the most, as they avoid capital cost. Banks and hospitals often prefer a hybrid model. Benefits outweigh risks when governance and cost control are in place.
? 5 | 6 | End-Sem 2024: 5 | Explain the importance of BI in customer relationship management.
- **Single customer view:** joins sales, service and web data.
- **Segmentation:** groups by value and behaviour (recency, frequency, money spent).
- **Churn prediction:** finds customers likely to leave.
- **Cross-selling:** association rules suggest related products.
- **Campaign analysis:** measures response and return.
- **Service quality:** tracks complaints and response time.
> Customer data > BI analysis > Segment or score > Personal action > Measure
**Example:** a telecom firm offers a better plan to high-value customers whose usage falls, and compares churn before and after.
? 3 | 6 | End-Sem 2024: 3 | Give examples of BI applications in manufacturing.
- **Predictive maintenance:** sensor data warns of machine failure.
- **Quality control:** finds which shift or batch causes defects.
- **Production and inventory planning:** forecasts demand and tracks OEE (availability × performance × quality).
Also: supplier performance and energy use.
? 9 | 6 | End-Sem 2024: 9 | Create a plan for integrating Web 2.0 and social networking features into an existing BI system.
**Goal:** add customers' opinions and staff collaboration to existing sales reports.
> Assess > Collect > Store > Analyse > Integrate > Pilot > Govern and extend
| Phase | Work | Output
| 1. Assess | Set goals, choose platforms, check law | Use cases and KPIs
| 2. Collect | Official APIs, reviews, forums | Raw posts
| 3. Store | Data lake for text; link by product and date | Joined data
| 4. Analyse | Sentiment, topics, influencers | Scores
| 5. Integrate | Add to warehouse and dashboards | One view
| 6. Pilot | One product line | Feedback
| 7. Extend | Training, monitoring | Company-wide use
**Web 2.0 features inside BI**
- Comments and tags on reports.
- Shared dashboards and alerts.
- Wiki for definitions of measures.
- Rating of useful reports.
**KPIs:** sentiment score, share of voice, response time, sales after a campaign.
**Example:** a phone maker sees negative posts on "battery" rise two days before returns increase. The dashboard places both lines together, and the service team acts early.
| Risk | Control
| Privacy | Consent, aggregate data, remove names
| Fake posts | Bot filtering
| Biased sample | Combine with survey and sales
| Volume | Stream processing, sampling
| API changes | Several sources
**Success test:** the pilot should show faster response to complaints and better forecasts before it is extended.
? 5 | 6 | End-Sem 2024: 5 | Describe the impact of BI on healthcare monitoring.
**On processes**
- Live dashboards of beds, ICU and waiting time.
- Alerts from monitors and wearables.
- Better staff and medicine planning.
- Tracking of infections and epidemics.
**On outcomes**
- Early warning of a worsening patient.
- Fewer readmissions and errors.
- Shorter stay and lower cost.
**Example:** a score from pulse, temperature and blood pressure warns staff of possible sepsis hours earlier.
**Challenges:** privacy, data in separate systems, false alarms. BI supports the doctor and does not replace clinical judgement.
? 3 | 6 | End-Sem 2024: 3 | List applications of BI in higher education.
- **Student success:** find students at risk from attendance and marks.
- **Admissions:** forecast applications and target outreach.
- **Resources and quality:** plan rooms, faculty load and budgets; prepare accreditation reports.
Also: placement analysis.
? 6 | 3 |  | Define a data warehouse and explain any one schema.
**Data warehouse (Inmon):** a subject-oriented, integrated, time-variant and non-volatile collection of data that supports management decisions.
- **Subject-oriented:** sales, customers. **Integrated:** one format from many sources. **Time-variant:** keeps years of history. **Non-volatile:** loaded and read, not edited daily.
**Star schema:** one fact table in the centre, joined directly to dimension tables.
| Table | Content
| Fact_Sales | date_key, product_key, store_key, quantity, amount
| Dim_Date | day, month, year
| Dim_Product | name, category, brand
| Dim_Store | store, city, state
- **Fact:** numbers to measure. **Dimension:** ways to view them.
**Advantages:** few joins, fast, easy to understand. **Limit:** repeated values in dimensions.
**Other schemas:** snowflake (dimensions split further), galaxy (facts share dimensions).
Draw the fact table with three dimensions around it.
? 9 | 3 |  | Develop a plan for data quality assessment and profiling for a specific business dataset.
**Dataset:** customer table of an online shop, 100,000 rows: id, name, phone, email, city, birth date, last order.
> Set goals > Profile > Measure > Find causes > Fix > Monitor
**Step 1, goals:** correct contacts for a campaign. Target: 98% valid phone numbers.
**Step 2, profiling**
- **Column:** type, nulls, distinct values, range, pattern.
- **Between columns:** last order must not be before the birth date.
- **Between tables:** each order's customer id must exist.
**Step 3, measure** (illustrative figures)
| Dimension | Rule | Result | Target
| Completeness | Email filled | 91% | 95%
| Validity | Phone has 10 digits | 93% | 98%
| Uniqueness | One row per customer | 96% | 99%
| Consistency | City spelled one way | 88% | 98%
| Accuracy | Sample checked by call | 94% | 97%
| Timeliness | Updated within a year | 80% | 90%
**Step 4, causes:** no check on the web form; two source systems.
**Step 5, fix**
- Check format at entry; standard city list.
- Merge duplicates by phone and name.
- Fill or mark missing values.
**Step 6, monitor:** run rules after every load, show a quality dashboard, name an owner for each field.
**Tools:** SQL, Power Query column profile, Python, Talend.
**Benefit:** fewer failed deliveries and trusted reports. For 6 marks, shorten the table to four rows.
? 6 | 3 |  | Draw the data provisioning process, showing key stages and components.
**Data provisioning** makes data ready and available for BI.
> Sources: ERP, CRM, files, web > Extract: full or CDC > Staging area > Profile and clean > Transform and enrich > Load > Warehouse > Marts and cubes > Reports, dashboards
| Stage | Component | Work
| Source | Databases, APIs | Raw data
| Extract | Connectors, CDC | Copy new data
| Staging | Temporary store | Safe place to work
| Quality | Profiler, rules | Remove errors, duplicates
| Transform | ETL tool, lookups | Same format, keys
| Load | Initial, incremental | Fill warehouse
| Serve | Marts, cubes | Fast access
**Supporting all stages:** metadata, scheduling, security, error log.
**Example:** each night, orders from the web shop and store bills are joined, cleaned and shown on the 8 a.m. dashboard.
In the exam draw this as a left-to-right flowchart, with a loop from "Quality" back to the source for rejected rows.
? 6 | 3 |  | Differentiate between initial and incremental loading in ETL.
| Point | Initial (full) load | Incremental load
| When | First time, or to rebuild | Regularly after that
| Data moved | All history | Only new or changed rows
| Time | Long, hours or days | Short
| Target | Empty or cleared | Existing data kept
| Method | Bulk insert | Insert, update (merge)
| Change detection | Not needed | Timestamp or CDC
| Difficulty | Simple | Must handle updates, deletes
| Recovery | Run again | Restart from last checkpoint
| Load on source | Heavy once | Light
**Example:** 5 years of sales (50 million rows) are loaded once. Each night only the day's 30,000 rows are added.
**Order:** load dimensions first, then facts, so that keys exist.
**Advice:** drop indexes before the initial load and rebuild them after; use a high-water mark, such as the last loaded date, for incremental loads.
? 6 | 3 |  | Compare data provisioning in Tableau, Power BI and Dundas BI.
| Point | Tableau | Power BI | Dundas BI
| Preparation tool | Tableau Prep | Power Query (M language) | Built-in data cubes, visual ETL
| Connection | Live or extract | Import, DirectQuery, live | Direct or stored in its warehouse
| In-memory engine | Hyper | VertiPaq | In-memory cubes
| Modelling | Relationships, joins, blending | Star model, DAX measures | Data cube and metrics layer
| Refresh | Schedule on server | Schedule, incremental refresh | Schedule
| Strength | Visual exploration | Microsoft integration, low entry cost | Customizing and embedding
| Limit | Higher cost | Best on Windows | Smaller community
**Same points:** all connect to files, databases and cloud, and allow scheduled refresh.
**Differences:** Power BI cleans and models inside one tool; Tableau is strongest once data is ready; Dundas suits dashboards built into another product.
**Choice:** an Office 365 company would pick Power BI; an analyst team, Tableau. Features change, so check the current version.
? 9 | 4 |  | Analyse the impact of incomplete data on analysis and propose strategies to handle it.
**Incomplete data** has missing values, records or periods.
**Types**
- **MCAR:** missing completely at random, such as a lost form.
- **MAR:** depends on another known column; young users skip income.
- **MNAR:** depends on the missing value itself; high earners hide income.
**Impact**
| Effect | Example
| Bias | Average income too low if the rich do not answer
| Smaller sample | Less certain results
| Wrong relations | Correlation weakened
| Algorithm failure | Many models reject missing values
| Bad decisions | Stock planned from half the stores
**Example:** incomes 20, 30, 40, 50 and one missing value of 160 (thousands). The average of known values is 35, but the true average is 60.
**Strategies**
| Strategy | When | Caution
| Delete rows | Few missing, MCAR | Loses data
| Delete column | Mostly empty | May lose a useful field
| Mean or median | Numeric, few gaps | Reduces spread
| Mode or "Unknown" | Categories | May create a false group
| Forward fill, interpolation | Time series | Not for long gaps
| Regression or KNN | Related columns exist | More work
| Multiple imputation | Careful statistics | Complex
| Missing flag | Absence has meaning | Extra column
**Steps:** measure the share missing → find the reason → choose method → compare results before and after → record what was done.
**Prevent:** required fields, checks at entry, sensor alerts.
For 5 marks, give the impact and explain one strategy, such as median imputation.
? 6 | 4 |  | Propose a feature extraction method for a specific domain and explain its benefits.
**Feature extraction** makes new, more useful variables from raw data.
**Domain:** customer churn in telecom. **Method:** RFM features plus PCA.
> Call and bill records > Group by customer > Build features > Standardize > PCA > Model
| New feature | From | Meaning
| Recency | Date of last recharge | Still active?
| Frequency | Calls per week | Habit
| Monetary | Average bill | Value
| Trend | This month ÷ last month | Falling use
| Complaint rate | Complaints per month | Dissatisfaction
- PCA then joins highly correlated usage columns into a few components.
**Example:** 2 million call rows become 50,000 customers with 5 features each.
**Benefits:** less data, faster training, less noise, less overfitting, better accuracy, clearer meaning.
**Other domains:** text (TF-IDF), images (CNN features), sensors (average and frequency peaks).
**Limit:** needs domain knowledge; PCA parts are harder to explain.
? 6 | 4 |  | Evaluate strengths and weaknesses of correlation measures in multivariate analysis.
**Covariance** shows direction; **correlation** rescales it from −1 to 1.
= r = Σ(x − x̄)(y − ȳ) / √[ Σ(x − x̄)² Σ(y − ȳ)² ]
| Measure | Strength | Weakness
| Pearson | Simple, no units | Linear only, sensitive to outliers
| Spearman (ranks) | Any steady rise or fall, robust | Loses exact distances
| Kendall | Good for small samples, ties | Slower
| Partial correlation | Removes effect of a third variable | Needs right control variables
| Multiple correlation R | One variable with many | Rises with extra variables
**Correlation matrix:** in multivariate analysis, all pairs are shown as a heat map. It finds duplicate variables quickly, but shows only pairs, not joint effects.
**Example:** ice cream sales and drowning correlate, but temperature drives both; partial correlation reveals this.
**Evaluation:** useful for screening variables, but correlation is not cause, and y = x² can give r = 0. Always look at a scatter plot.
? 6 | 5 |  | Analyse the strengths and limitations of linear regression in different scenarios.
= y = b0 + b1x1 + b2x2 + … + error
**Strengths**
- Simple, fast and easy to explain: each coefficient is the change in y for one unit of x.
- Works with small data.
- Gives confidence intervals; a good baseline.
**Limitations**
- Only linear relations, unless terms are added.
- Outliers pull the line.
- Correlated inputs make coefficients unstable.
- Poor beyond the range of the data.
| Scenario | Suitable? | Reason
| Sales against advertising in normal range | Yes | Near linear
| House price with outliers | With care | Use log or robust regression
| Yes or no result | No | Use logistic regression
| Seasonal sales | Partly | Add season variables
| Many related inputs | With ridge or lasso | Handles overlap
**Conclusion:** start with linear regression, check residuals, and move to complex models only if they predict clearly better.
? 9 | 5 |  | Design a linear regression model for a dataset and make predictions.
**Problem:** predict monthly sales from advertising spend.
| Spend x (₹ lakh) | 1 | 2 | 3 | 4 | 5
| Sales y (₹ lakh) | 12 | 19 | 29 | 37 | 45
> Define > Collect > Explore > Fit > Evaluate > Predict > Monitor
**Fit**
- x̄ = 3, ȳ = 28.4
- Σ(x − x̄)(y − ȳ) = 84; Σ(x − x̄)² = 10
= b1 = 84 / 10 = 8.4 ; b0 = 28.4 − 8.4 × 3 = 3.2
= Sales = 3.2 + 8.4 × Spend
**Meaning:** each extra lakh of advertising goes with ₹8.4 lakh more sales.
**Evaluate**
| x | y | Predicted | Error
| 1 | 12 | 11.6 | 0.4
| 2 | 19 | 20.0 | −1.0
| 3 | 29 | 28.4 | 0.6
| 4 | 37 | 36.8 | 0.2
| 5 | 45 | 45.2 | −0.2
- Sum of squared errors = 1.6; total = 707.2.
- R² = 1 − 1.6/707.2 = 0.998.
**Predict:** for x = 6, sales = 3.2 + 50.4 = ₹53.6 lakh. Treat it with care, since 6 is outside the data.
**For a complex problem** use several relevant variables:
= Sales = b0 + b1·Spend + b2·Price + b3·Festival + b4·Rival price
- Festival is coded 0 or 1. Remove inputs that overlap, split into training and test data, and use ridge if variables are many.
- Check residuals, adjusted R² and RMSE on test data.
**Limit:** correlation in past data does not prove that advertising alone caused the sales. For 6 marks, give the design, variables and evaluation.
? 6 | 5 |  | Critically analyse clustering results from partition and hierarchical methods.
**Partition (K-means, K-medoids):** divides data into K groups. **Hierarchical:** builds a tree.
| Point | Partition | Hierarchical
| K | Must be given | Chosen after, by cutting
| Speed | Large data | Small data
| Stability | Depends on start | Same each time
| Outliers | K-means weak, K-medoids better | Single linkage forms chains
| Shape | Round groups | Depends on linkage
| Mistake | Can be corrected | Early merge is final
| Reading | Centres | Dendrogram shows levels
**Judging the outcome**
- **Silhouette** (−1 to 1): near 1 is well separated.
- **Within-cluster sum of squares:** lower is tighter.
- **Dunn index:** higher is better.
- **Business sense:** can each group be named and used?
**Example:** K-means with K = 3 on customers gives silhouette 0.55; the dendrogram suggests 4, because it shows that "high value" has two parts. The analyst chooses 4, as each needs a different offer (illustrative values).
**Critical view:** both always give clusters, even in random data, so validate before use.
? 6 | 5 |  | Evaluate the trade-offs between Bayesian methods and logistic regression in classification.
**Naive Bayes** learns P(X given C) and P(C), then applies Bayes' theorem. **Logistic regression** learns P(C given X) directly.
| Point | Naive Bayes | Logistic regression
| Type | Generative | Discriminative
| Assumption | Features independent in each class | Linear log-odds
| Small data | Good | May overfit
| Large data | Often overtaken | Usually better
| Speed | One pass, very fast | Iterative
| Correlated features | Counts evidence twice | Handles better
| Missing values | Can skip the feature | Must be filled
| Probabilities | Often too extreme | Better calibrated
| Explanation | Class likelihoods | Odds ratio per feature
**Example:** spam filter with 500 e-mails and thousands of words: Naive Bayes. Loan default with 100,000 records and related variables: logistic regression.
**Other Bayesian methods:** Bayesian networks show dependence between variables but are harder to build.
**Conclusion:** try both, compare by cross validation, and consider how easily the result can be explained.
? 6 | 5 |  | Propose a clustering strategy for a large dataset and justify it.
**Case:** 20 million customers of a shopping site; goal: 5 to 8 usable segments.
> Clean > Build RFM features > Log and standardize > Sample > Choose K > Mini-batch K-means > Validate > Use
| Choice | Justification
| RFM features | Three numbers in place of millions of clicks
| Log and scale | Spend is skewed; units differ
| Sample of 50,000 | Elbow and silhouette are quick to test
| Mini-batch K-means on Spark | Near-linear time, fits large data
| k-means++ start | Better first centres
| Validate on a second sample | Checks that segments are stable
**Why not hierarchical?** It needs all pair distances; 20 million rows give about 2 × 10¹⁴ pairs.
**Why not DBSCAN?** Good for odd shapes and noise, but difficult to tune at this size. Use it if fraud clusters are the goal.
**Alternative:** BIRCH first makes summaries, then hierarchical clustering on them.
**Use:** name each segment, plan an offer, and refresh monthly.
? 8 | 6 |  | Propose a BI solution for logistics and supply chain management.
**Scenario:** a grocery distributor with 5 warehouses and 300 stores has late deliveries and spoiled goods.
> Orders, GPS, stock, weather > ETL and stream > Warehouse > Forecast and route models > Dashboards, alerts
| Problem | BI feature | KPI
| Late delivery | GPS map with delay alert | On-time rate
| Empty shelves | Demand forecast by store | Stock-out rate
| Spoiled goods | Expiry and temperature alert | Waste %
| High fuel cost | Route optimization | Cost per km
| Weak supplier | Scorecard | Lead time
**Dashboards**
- **Operations:** live vehicles and alerts.
- **Manager:** weekly trend by warehouse.
- **Head office:** cost and service level.
**Star schema:** Fact_Delivery with date, route, vehicle, store and product.
**Steps:** pilot in one warehouse for 3 months, measure, train staff, extend.
**Benefits:** lower stock, faster delivery, less waste, better negotiation with suppliers, early warning of disruption.
**Example:** the forecast sees higher milk demand on festival days, so stock moves the night before.
**Risks:** poor GPS data, partners' unwillingness to share, resistance of drivers.
For 5 marks, list the benefits: demand forecast, inventory, routes, supplier scoring, visibility.
? 8 | 6 |  | Develop a CRM strategy that uses BI tools and analytics.
**Goal:** a telecom firm wants to cut churn from 5% to 4% a month and raise sales to present customers.
> Collect > Single view > Segment > Predict > Act > Measure > Improve
| Step | BI tool or method | Result
| Collect | ETL from billing, app, call centre | One customer record
| Segment | RFM, K-means | Gold, regular, at risk, new
| Predict | Logistic regression for churn | Score 0 to 1
| Recommend | Association rules | Next best offer
| Listen | Sentiment analysis | Top complaints
| Act | CRM system campaign | Call, message, discount
| Measure | Power BI dashboard | Churn, response, lifetime value
**Actions by segment**
- **Gold:** personal service, early offers.
- **At risk:** a call within 24 hours and a better plan.
- **New:** welcome guide.
- **Regular:** cross-sell data packs.
**Example:** a customer whose usage fell 40% and who complained twice scores 0.82. An agent calls and changes the plan.
**Test:** give offers to one group and none to a similar one; the difference shows the true effect.
**Protect:** consent, limited access, no sale of data.
**Benefits:** higher loyalty and lower cost than winning new customers. For 6 marks, omit the segment actions.
? 6 | 6 |  | Compare mobile BI with traditional BI.
**Mobile BI** gives reports and alerts on phones and tablets. **Traditional BI** is used on office computers.
| Point | Mobile BI | Traditional BI
| Place | Anywhere | Mostly office
| Speed of decision | Immediate, push alerts | When at the desk
| Screen | Small, few KPIs | Large, detailed
| Analysis | Simple filter, drill | Deep, complex
| Features | GPS, camera, touch | Full keyboard, many windows
| Security | Risk of lost phone | Easier to control
| Connection | Needs network or cache | Stable
| Users | Field staff, managers | Analysts
**Advantages of mobile BI:** quick action, use on site, higher use by managers.
**Disadvantages:** small screen, security, battery, separate design.
**Example:** a sales officer sees a shop's past orders while standing in it; the analyst builds the forecast at the office.
**Security needs:** device lock, encryption, remote wipe, multi-factor login.
**Conclusion:** they work together: analyse on the desktop, watch and act on the mobile.
? 5 | 6 |  | Identify and analyse key issues related to analytics, such as privacy and security.
- **Privacy:** personal data may be used without clear consent. Solution: ask consent, collect only what is needed, anonymize.
- **Security:** a central warehouse is an attractive target. Solution: encryption, role-based access, audit.
- **Legal compliance:** India's Digital Personal Data Protection Act, 2023, and GDPR in Europe set duties.
- **Bias and fairness:** old data can repeat unfair decisions, as in hiring. Test results by group.
- **Data quality:** wrong input gives wrong advice.
- **Ownership and transparency:** who owns the data, and can the result be explained?
**Example:** removing names is not enough; PIN code, birth date and gender together may still identify a person.
**Analysis:** trust is the real cost of failure, so privacy should be designed in from the start.
? 6 | 6 |  | Evaluate the future impact of location-based analytics on organizational decisions.
**Location-based analytics** adds place (GPS, address, beacons) to business data to show where things happen and why.
> Location data > Map layers > Join with sales, people > Patterns > Decision
| Area | Decision improved
| Retail | Where to open a store
| Logistics | Live routing
| Marketing | Offers near the shop (geofencing)
| Banking | ATM placement, fraud by place
| Insurance | Flood risk by area
| Government | Ambulance placement
**Future impact**
- Real-time decisions with 5G and IoT sensors.
- Prediction of crowd and demand by area.
- Indoor positioning in malls and factories.
- Digital twins of cities and warehouses.
**Example:** a coffee chain joins footfall, rent and rival maps, and rejects a busy street because three rivals are within 200 m.
**Concerns:** tracking people without consent, wrong GPS, cost, bias against areas with few phones.
**Evaluation:** strong benefit where place affects result; success depends on consent and aggregate use.
? 9 | 3 |  | Discuss data duplication and the handling of late-arriving facts in BI.
**1. Data duplication**
The same fact or entity is stored more than once.
- **Causes:** several source systems, repeated loads, spelling differences.
- **Harm:** counted twice, slow queries, extra storage, lost trust.
- **Example:** an order loaded twice shows ₹2,000 in place of ₹1,000.
- **Handling:** business keys, unique constraints, fuzzy matching, golden record, idempotent loads.
- **Useful duplication:** replicas for safety and summary tables for speed.
**2. Late-arriving facts**
A fact that reaches the warehouse after its period was loaded.
- **Causes:** offline shops, network failure, partner files sent late.
- **Problem:** closed totals change, and the fact must link to the dimension values valid **at the time of the event**, not today.
**Example:** a sale of 28 March arrives on 3 April. The customer moved from Pune to Nashik on 1 April.
| Customer key | Customer | City | Valid from | Valid to
| 501 | Asha | Pune | 1 Jan 2024 | 31 Mar 2025
| 502 | Asha | Nashik | 1 Apr 2025 | 31 Dec 9999
The right key is 501, because the sale took place on 28 March.
**Handling**
> Fact arrives > Compare event date and load date > Find dimension row valid on event date > Insert > Recalculate totals
- Store both event date and load date.
- Keep dimension history (slowly changing dimension type 2).
- Reload recent days, such as the last 7, in each run.
- Recalculate only the changed summary periods.
- If the **dimension** is late, insert a placeholder row and fill it later.
- Mark recent reports as provisional.
**Link between the two:** reloading for late facts can itself create duplicates, so loads must update existing rows, not blindly insert.
**Importance:** correct history, trusted month-end figures and fair comparison between periods.
? 8 | 4 |  | Develop a sampling strategy for a large dataset, considering the goals of data reduction.
**Case:** 50 million card payments, of which 0.2% are fraud. **Goals:** faster modelling, nearly the same result, rare class kept.
> Define goal > Profile > Choose method > Fix size > Draw > Check > Use
**Method: stratified sampling**
| Group | In data | Sample | Reason
| Fraud | 100,000 | 100,000 (all) | Rare and important
| Genuine | 49,900,000 | 900,000 | Enough variety
The genuine part is also divided by month and city, so no season or place is lost. The data falls from 50 million to 1 million rows, a reduction of 98%.
**Why not simple random?** A random sample of 10,000 rows would hold only about 20 frauds.
**Size for estimating a share:**
= n = z² p(1 − p) / e²
For 95% confidence (z = 1.96), p = 0.5 and error 1%: n = 3.8416 × 0.25 / 0.0001 = 9,604.
**Check**
- Compare averages and distributions with the full data.
- Draw a second sample; results should agree.
- Give weights to correct the changed fraud share, or probabilities will be too high.
- Test the model on data with the real share.
**Other methods:** systematic (every k-th row), cluster (whole branches), reservoir (for streams of unknown length).
**Benefit against risk:** hours become minutes, but very rare patterns may be missed, so do the final test on the full set.
? 8 | 4 |  | Apply standardization to a dataset and show how it improves data quality.
**Standardization (z-score)** changes a column to mean 0 and standard deviation 1.
= z = (x − mean) / SD
**Dataset**
| Customer | Age | Income (₹) | z Age | z Income
| A | 20 | 2,00,000 | −1.41 | −1.41
| B | 30 | 4,00,000 | −0.71 | −0.71
| C | 40 | 6,00,000 | 0 | 0
| D | 50 | 8,00,000 | 0.71 | 0.71
| E | 60 | 10,00,000 | 1.41 | 1.41
**Working for age:** mean = 40; variance = (400 + 100 + 0 + 100 + 400)/5 = 200; SD = 14.14. For A, z = (20 − 40)/14.14 = −1.41.
**Working for income:** mean = 6,00,000; SD = 2,82,843.
**What improves**
- **Before:** the distance between A and B is ruled by income (2,00,000 against 10 years), so age has no effect.
- **After:** both differ by 0.71, so both count equally.
- Values with different units can be compared.
- Outliers are easy to see: |z| above 3.
- K-means, KNN, PCA and gradient descent work better.
**Compare with min-max:** x′ = (x − min)/(max − min) gives ages 0, 0.25, 0.5, 0.75, 1. It keeps a fixed range but is more affected by outliers.
**Limits**
- Does not repair wrong or missing values.
- Original units are lost, so keep the mean and SD to convert back.
- Find mean and SD from training data only.
Decision trees do not need it.
? 9 | 5 |  | Implement a clustering method on a dataset and interpret the results.
**Method:** K-means. **Data:** six customers, visits per month and spend (₹ thousand).
| Customer | A | B | C | D | E | F
| Visits | 1 | 2 | 2 | 8 | 9 | 10
| Spend | 2 | 1 | 3 | 8 | 10 | 9
**Step 1:** K = 2; first centres are A (1, 2) and D (8, 8).
**Step 2, distances**
| Point | To A | To D | Group
| A | 0 | 9.22 | 1
| B | 1.41 | 9.22 | 1
| C | 1.41 | 7.81 | 1
| D | 9.22 | 0 | 2
| E | 11.31 | 2.24 | 2
| F | 11.40 | 2.24 | 2
**Step 3, new centres**
- Group 1: ((1+2+2)/3, (2+1+3)/3) = (1.67, 2)
- Group 2: ((8+9+10)/3, (8+10+9)/3) = (9, 9)
**Step 4:** assign again; no point changes, so stop.
**Quality:** within-cluster sum of squares = 2.67 + 4.00 = 6.67. The centres are about 10.1 apart, so the groups are clearly separate.
**Python**
= from sklearn.cluster import KMeans
= km = KMeans(n_clusters=2, n_init=10, random_state=1).fit(X)
= km.labels_, km.cluster_centers_, km.inertia_
**Interpretation**
| Group | Profile | Action
| 1: A, B, C | Few visits, low spend | Welcome coupons, reminders
| 2: D, E, F | Frequent, high spend | Loyalty reward, early access
**Cautions:** scale the variables if units differ greatly, use the elbow method for K, and check with more data, since six customers are only for illustration.
? 9 | 5 |  | Develop a classification model for a specific problem and evaluate its performance.
**Problem:** predict which telecom customers will leave next month. **Target:** churn, yes or no.
> Define > Prepare data > Split 80/20 > Train > Test > Tune > Deploy
**Data:** 1,000 customers: tenure, monthly bill, usage change, complaints, contract type.
**Prepare**
- Fill missing bills with the median.
- Code contract type as 0 or 1; standardize numbers.
- Stratified split: 800 for training, 200 for testing.
**Model:** a decision tree (or logistic regression as baseline).
- Rule learned: IF complaints ≥ 2 AND usage falls by more than 30% THEN churn.
**Test result on 200 customers** (illustrative)
| Actual | Predicted leave | Predicted stay
| Leave (50) | TP = 36 | FN = 14
| Stay (150) | FP = 10 | TN = 140
**Measures**
- Accuracy = 176/200 = 0.88
- Precision = 36/46 = 0.78
- Recall = 36/50 = 0.72
- F1 = 2 × 0.78 × 0.72 / (0.78 + 0.72) = 0.75
**Reading the result**
- A model that says "nobody leaves" already has 75% accuracy, so accuracy alone misleads.
- 14 leavers are missed. As losing a customer costs more than a phone call, recall matters most.
- Lower the threshold from 0.5 to 0.35 to find more leavers, accepting more false alarms.
**Improve:** 5-fold cross validation, random forest, class weights, new features.
**Use:** score all customers weekly and send the top 5% to the retention team. Watch for drift and retrain.
Also draw the ROC curve; area under the curve near 1 is best.
? 9 | 6 |  | Design a BI system for healthcare monitoring: data sources and visualization.
**Aim:** help a 300-bed hospital see patient risk and use beds and staff well.
> Sources > Integration > Warehouse + live store > Models > Dashboards and alerts
**Data sources**
| Source | Data | Speed
| Bedside monitors, wearables | Pulse, oxygen, pressure | Seconds
| Electronic records | Diagnosis, medicine | Hourly
| Laboratory | Test results | On completion
| Admission system | Beds, stay | Live
| Billing, pharmacy | Cost, stock | Daily
**Design**
- Stream path for monitors; nightly ETL for the rest; HL7 or FHIR standards for exchange.
- Star schema: Fact_Vitals and Fact_Admission with patient, time, ward and doctor.
- Models: early warning score, readmission risk, bed demand.
**Visualization**
| User | View
| Nurse | Colour-coded bed list with alerts
| Doctor | Line chart of vitals with normal band
| Manager | Gauge of bed occupancy, bar of waiting time
| Health officer | Map and trend of infections
**Example:** oxygen falls and pulse rises over 20 minutes; the score crosses its limit, and the nurse's screen and phone show an alert.
**Security:** role-based access, encryption, audit log, masked names in research.
**KPIs:** response time to alerts, average stay, readmission rate, occupancy.
**Challenges:** false alarms, old systems, missing data, staff training.
**Safety:** the system supports medical staff; the decision remains with them. Test it in one ward first.
? 9 | 6 |  | Develop a hypothetical BI solution for a higher education institution.
**Institution:** an engineering college with 4,000 students. **Problems:** late notice of weak students, uneven rooms, slow accreditation reports.
> Admission, attendance, LMS, exam, placement > ETL > Warehouse > Models > Role-based dashboards
**Key features**
| Feature | Data | User
| At-risk alert | Attendance, tests, LMS logins | Mentor
| Result analysis | Marks by subject, year | Head of department
| CO-PO attainment | Marks mapped to outcomes | Accreditation team
| Room and timetable use | Timetable, strength | Administration
| Admission forecast | Past applications | Principal
| Placement analysis | Skills, offers | Training cell
**Star schema:** Fact_Result (marks, attendance) with student, subject, term and faculty.
**Example:** a student with 58% attendance, low unit test marks and no LMS login for 10 days gets a high risk score. The mentor calls the same week, not after the final exam.
**Plan**
- Months 1 to 2: clean and join data.
- Months 3 to 4: pilot in one department.
- Months 5 to 6: extend to all, train staff.
**Benefits**
- Fewer failures and dropouts.
- Accreditation reports in hours, not weeks.
- Better use of rooms and staff.
- Stronger placement planning.
**KPIs:** pass rate, dropout rate, room use, placement rate.
**Concerns:** consent, access only for those who need it, and care not to label students; a score should lead to help, not punishment.
**Tools:** Power BI with SQL Server is a low-cost start.
`;
