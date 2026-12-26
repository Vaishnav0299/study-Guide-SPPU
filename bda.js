(window.NOTES=window.NOTES||{}).bda=String.raw`
@ 1
Big data is data too large, fast or varied for ordinary databases. It is described by the five Vs: volume, velocity, variety, veracity and value.
**BI versus big data.** BI reports on clean, structured history. Big data analytics also handles raw text, images and streams, and predicts.
**Four kinds of analytics.** What happened (descriptive), why (diagnostic), what will happen (predictive), what to do (prescriptive).
**Soft state, eventual consistency.** Many NoSQL stores accept that copies differ briefly so that the system stays available.
@ 2
**K-means.** Pick K centres, give each point to its nearest centre, move the centres to the average, and repeat until nothing changes.
**Association rules.** Find items bought together. Support: how common. Confidence: how reliable. Lift: how much better than chance (above 1 is useful).
**Apriori.** If a set of items is rare, every larger set containing it is rare too, so skip it.
**Regression.** Linear predicts a number. Logistic predicts the probability of a class.
@ 3
**R** is a language for statistics. Data usually sits in a data frame, a table whose columns may have different types.
**Dirty data.** Missing values, duplicates, wrong types and outliers. Look first (summary, boxplot), then fix.
**Analytics lifecycle.** Six phases, and you may go back at any time.
> Discovery > Data preparation > Model planning > Model building > Communicate results > Operationalize
@ 4
**Exploratory data analysis** means looking at the data before modelling: distributions, relations, gaps and outliers.
**Ensembles.** Many models vote. Bagging trains them in parallel on random samples. Boosting trains them in turn, each fixing earlier mistakes. A random forest is bagging of trees with random features.
**Evaluation.** Test on data the model has not seen: holdout, random subsampling or cross validation. A confusion matrix shows the kinds of error.
@ 5
A good picture shows a pattern faster than a table. With big data the trouble is too many points, too much speed and too many variables, so data is aggregated, sampled or filtered.
**Match chart to question.** Trend: line. Comparison: bar. Relation: scatter. Share: stacked bar or treemap. Place: map. Density: heat map.
**Tools.** Tableau for drag and drop, D3.js for full control in code, Google Charts for quick web charts, Candela for reusable web components.
@ 6
**Applications.** Retail (recommendation, stock), finance (fraud, risk), healthcare (diagnosis, prediction) and supply chain (demand, routing).
**Tools by job.** Collect and read text: Semantria. Store: HBase, CouchDB. Extract from the web: Scraper, Mozenda.
**HBase** stores huge tables on HDFS and finds a row quickly by its key.
? 5 | 1 | In-Sem 2024: 5 | Differentiate between big data and business intelligence.
| Point | Business Intelligence | Big Data
| Data | Structured | Structured, semi-structured, unstructured
| Size | GB to TB | TB to PB
| Storage | Data warehouse | Data lake, HDFS, NoSQL
| Schema | On write | On read
| Focus | What happened | What will happen and why
| Processing | Mostly batch | Batch and real time
| Tools | Power BI, Tableau | Hadoop, Spark
**Example:** BI shows last month's sales by region; big data analytics uses clicks and reviews to predict next month's demand.
? 5 | 1 | In-Sem 2024: 5 | Explain the big data ecosystem and its components, with Looker as an example.
**Four groups in the ecosystem**
- **Data devices:** phones, sensors, cards that generate data.
- **Data collectors:** telecom, shops, websites.
- **Data aggregators:** firms that combine and sell data.
- **Data users and buyers:** banks, advertisers.
**Technology layers**
> Sources > Ingest: Kafka, Sqoop > Store: HDFS, HBase > Process: Spark, MapReduce > Analyse: Hive, MLlib > Visualize: Looker, Tableau
**Looker:** a cloud BI platform from Google. It models data with LookML, queries the database directly and shows shared dashboards.
**Example:** a food delivery firm stores orders in BigQuery, defines "late order" once in Looker, and every team sees the same figure.
The paper asked this twice: once in general and once with Looker.
? 5 | 1 | In-Sem 2024: 5 | Explain predictive analytics and Hadoop.
**Predictive analytics** uses past data, statistics and machine learning to estimate future results.
> Collect > Clean > Train model > Validate > Predict
Example: predicting which customers will leave. Methods: regression, decision trees, neural networks.
**Hadoop** is an open-source framework that stores and processes big data on clusters of ordinary machines.
- **HDFS:** splits files into 128 MB blocks and keeps three copies.
- **YARN:** manages resources.
- **MapReduce:** map processes blocks in parallel; reduce combines results.
**Link:** Hadoop holds and prepares years of data on which the predictive model is trained.
? 5 | 1 | In-Sem 2024: 5 | Explain the types of big data analytics with examples.
| Type | Question | Example (online shop)
| Descriptive | What happened? | Sales fell 10% in June
| Diagnostic | Why? | Delivery delays in two cities
| Predictive | What will happen? | Demand will rise 20% in October
| Prescriptive | What should we do? | Stock 5,000 more units in Pune
Value and difficulty grow from top to bottom.
**Techniques:** dashboards; drill-down and correlation; regression and classification; optimization and simulation.
? 5 | 1 | In-Sem 2024: 5 | Discuss the characteristics and challenges of big data.
**Characteristics**
- **Volume:** huge amounts, such as petabytes of video.
- **Velocity:** arrives fast, such as card payments.
- **Variety:** tables, text, images, logs.
- **Veracity:** uncertain quality.
- **Value:** useful only if insight is gained.
**Challenges**
- Storage and scaling cost.
- Poor data quality.
- Security and privacy laws.
- Joining different formats.
- Real-time processing.
- Shortage of skilled people.
? 5 | 2 | In-Sem 2024: 5 | Explain linear regression with an example.
Linear regression fits a straight line that predicts a number from an input.
= y = b0 + b1x ; b1 = Σ(x − x̄)(y − ȳ) / Σ(x − x̄)² ; b0 = ȳ − b1x̄
**Example:** study hours x = 1, 2, 3, 4, 5 and score y = 2, 4, 5, 4, 5.
- x̄ = 3, ȳ = 4; Σ(x − x̄)(y − ȳ) = 6; Σ(x − x̄)² = 10.
- b1 = 0.6, b0 = 4 − 1.8 = 2.2.
- **Model:** y = 2.2 + 0.6x. For x = 6, y = 5.8.
**Assumptions:** linear relation, independent errors, constant variance, normal errors. **Check with** R² and a residual plot.
? 5 | 2 | In-Sem 2024: 5 | Describe the Apriori algorithm and its significance.
Apriori finds frequent itemsets and then builds association rules.
**Principle:** every subset of a frequent itemset is frequent; so if a set is infrequent, its supersets can be skipped.
> Count single items > Remove rare > Join into pairs > Remove rare > Join into triples > Rules
**Example,** minimum support 2: {bread, milk}, {bread, butter}, {bread, milk, butter}, {milk}.
- Singles: bread 3, milk 3, butter 2.
- Pairs: bread-milk 2, bread-butter 2, milk-butter 1 (removed).
- Rule butter → bread: confidence = 2/2 = 100%.
**Significance:** cuts the search sharply; used in store layout and cross-selling. **Limit:** repeated scans; FP-Growth is faster.
? 5 | 2 | In-Sem 2024: 5 | Explain logistic regression and its real-world use.
Logistic regression predicts the probability of a class, usually yes or no.
= p = 1 / (1 + e^−z), z = b0 + b1x1 + b2x2 + …
- If p ≥ 0.5, predict class 1; the limit can be changed.
- Coefficients are found by maximum likelihood.
- log(p / (1 − p)) is linear in x.
**Example, passing an exam:** z = −4 + x, where x is hours studied. For x = 5, p = 0.73, so pass. For x = 2, p = 0.12, so fail.
**Uses:** loan default, disease risk, customer churn, spam. **Limit:** a linear boundary unless new features are added.
? 5 | 2 | In-Sem 2024: 5 | Explain the K-means algorithm with an example.
K-means divides data into K groups so that points are close to their own centre.
> Choose K centres > Assign points > Recompute centres > Repeat until stable
= Minimize WSS = Σ (distance of each point to its centre)²
**Example:** 2, 3, 4, 10, 11, 12 with K = 2 and centres 2 and 4.
- Round 1: {2, 3} and {4, 10, 11, 12}; centres 2.5 and 9.25.
- Round 2: {2, 3, 4} and {10, 11, 12}; centres 3 and 11.
- Round 3: no change, stop.
**Choosing K:** elbow in the WSS curve. **Cautions:** scale the data, start several times, outliers distort centres. **Use:** customer segments.
? 5 | 2 | In-Sem 2024: 5 | Explain association rule mining for grocery store transactions.
It finds items often bought together, written X → Y.
= Support = both / all ; Confidence = both / X ; Lift = confidence / support(Y)
**Example:** 100 bills; milk in 40, bread in 50, both in 30.
- Support = 30/100 = 0.30
- Confidence (milk → bread) = 30/40 = 0.75
- Lift = 0.75 / 0.50 = 1.5, so milk buyers are 1.5 times as likely to buy bread.
**Steps:** collect bills, set minimum support and confidence, run Apriori, keep rules with lift above 1, test on new data.
**Use:** shelf placement, combined offers, recommendations.
? 5 | 2 | In-Sem 2024: 5 | Differentiate between linear and logistic regression.
| Point | Linear | Logistic
| Output | Continuous number | Probability, class
| Range | −∞ to ∞ | 0 to 1
| Curve | Straight line | S-shaped
| Fitted by | Least squares | Maximum likelihood
| Loss | Mean squared error | Log loss
| Evaluated by | R², RMSE | Accuracy, AUC
| Example | House price | Will the loan default?
Both use a linear combination of inputs; logistic passes it through a sigmoid.
? 10 | 3 | End-Sem 2024: 10 | How do analysts detect and handle dirty data in R, and how do anomalies affect decisions?
**Dirty data** is missing, duplicate, inconsistent, wrong or extreme data.
**Detect with statistics**
- summary(df): range, quartiles and number of NA values.
- colSums(is.na(df)): missing values in each column.
- duplicated(df): repeated rows. str(df): wrong types.
- table(df$city): spelling variants such as "Pune" and "pune".
**Detect with visualizations**
- hist(df$age): odd peaks, such as many people aged 0.
- boxplot(df$income): outliers beyond the whiskers.
- plot(df$age, df$income): impossible pairs.
**Outlier rule:** below Q1 − 1.5·IQR or above Q3 + 1.5·IQR.
**Handle**
= df$age[is.na(df$age)] <- median(df$age, na.rm = TRUE)
= df <- df[!duplicated(df), ]
= df$city <- tolower(trimws(df$city))
| Problem | Treatment
| Few missing values | Remove rows with na.omit
| Many missing values | Median, mode or model-based fill
| Wrong type | as.numeric, as.Date
| Outlier by mistake | Correct or remove
| Real outlier | Keep, cap or log-transform
> Load > Inspect > Plot > Clean > Check again > Document
**Effect on decisions:** a salary typed as 5,000,000 in place of 50,000 raises the average, so a shop may target the wrong customers. Missing records from one area bias a model against it. Duplicates inflate sales.
**Caution:** an anomaly may be the finding, such as fraud. Investigate before deleting.
? 10 | 3 | End-Sem 2024: 10 | Describe attribute types and how R handles numeric, character, logical and factor data.
An **attribute** is a property of a data object, such as age or city.
| Type | Meaning | Operations | Example
| Nominal | Names only | =, ≠ | City, gender
| Ordinal | Names with order | <, > | Low, medium, high
| Interval | Equal gaps, no true zero | +, − | Temperature in °C
| Ratio | True zero | ×, ÷ | Income, age
Nominal and ordinal are **categorical** (qualitative); interval and ratio are **numeric** (quantitative). Numeric values may be **discrete** (children) or **continuous** (height).
**In R**
- **Numeric:** decimals by default; integers use L. Functions: mean, sd, sum.
= x <- 25.5 ; n <- 10L ; class(x) gives "numeric"
- **Character:** text in quotes. Functions: nchar, toupper, paste, substr.
= name <- "Asha" ; paste(name, "Patil")
- **Logical:** TRUE or FALSE, from comparisons; counts as 1 and 0.
= age <- c(15, 22, 30) ; sum(age > 18) gives 2
- **Factor:** categories stored as integer codes with labels (levels).
= f <- factor(c("low", "high", "low"), levels = c("low", "high"), ordered = TRUE)
| Data | R type
| Nominal | factor
| Ordinal | ordered factor
| Interval, ratio | numeric, integer
| Yes or no | logical
**Conversion:** as.numeric, as.character, as.factor. To turn a factor of numbers into numbers use as.numeric(as.character(f)), or you get the codes.
**Why it matters:** the type decides which chart, statistic and model are valid. The mean of city codes has no meaning.
? 8 | 3 | End-Sem 2024: 8 | Describe R functions for importing and exporting data.
**Before import:** check the folder with getwd() and set it with setwd("path").
| Task | Import | Export
| CSV | read.csv() | write.csv()
| Text, any separator | read.table() | write.table()
| Excel | readxl::read_excel() | writexl::write_xlsx()
| R object | readRDS() | saveRDS()
| Several objects | load() | save()
| Database | DBI::dbGetQuery() | DBI::dbWriteTable()
| JSON | jsonlite::fromJSON() | jsonlite::toJSON()
**Example**
= sales <- read.csv("sales.csv", header = TRUE, stringsAsFactors = FALSE, na.strings = c("", "NA"))
= head(sales) ; str(sales) ; summary(sales)
= write.csv(sales, "clean.csv", row.names = FALSE)
**Use them effectively**
- Set header, sep and na.strings correctly.
- Check types with str() right after import.
- For large files use data.table::fread or readr::read_csv.
- Use row.names = FALSE to avoid an extra column.
- Use RDS to keep factors and dates unchanged.
- Close database connections with dbDisconnect().
? 8 | 3 | End-Sem 2024: 8 | Explain the phases of the data analytics lifecycle with a diagram.
> 1 Discovery > 2 Data preparation > 3 Model planning > 4 Model building > 5 Communicate results > 6 Operationalize
- **Discovery:** learn the business, state the problem, check resources and form hypotheses.
- **Data preparation:** build a sandbox, extract, load and transform data, clean it. Usually the longest phase.
- **Model planning:** explore relations, choose variables and methods.
- **Model building:** create training and test sets, run and refine the model.
- **Communicate results:** compare with success criteria, explain value to stakeholders.
- **Operationalize:** run a pilot, deploy, monitor and retrain.
**Example, bank churn:** define churn; join account and call data; choose logistic regression; train and test; show that late complaints matter most; score customers each week.
The process is iterative, so draw it as a circle with arrows both ways.
**Key roles:** business user, sponsor, project manager, BI analyst, database administrator, data engineer, data scientist.
? 10 | 4 | End-Sem 2024: 10 | Explain data sourcing, data cleaning, univariate analysis and bivariate/multivariate analysis in EDA.
**EDA** studies data with statistics and plots before modelling, to find patterns, errors and useful variables.
**1. Data sourcing:** collecting data from the right places.
- **Private:** company databases, HR and sales records.
- **Public:** government portals, Kaggle, web pages, APIs.
- Check relevance, permission, freshness and format.
**2. Data cleaning**
- Fix rows and columns, such as extra headers.
- Treat missing values: remove or fill with median or mode.
- Remove duplicates and correct types.
- Handle outliers and standardize units.
**3. Univariate analysis:** one variable at a time.
| Variable | Statistics | Plots
| Numeric | Mean, median, SD, quartiles | Histogram, boxplot
| Categorical | Count, share, mode | Bar chart
Example: customer age has a median of 34 and is skewed right.
**4. Bivariate and multivariate analysis**
| Pair | Method
| Numeric-numeric | Scatter plot, correlation
| Categorical-numeric | Grouped boxplot, t-test
| Categorical-categorical | Contingency table, chi-square
Multivariate analysis studies three or more variables: pair plot, correlation heat map, PCA.
Example: income and spending correlate at 0.7, and more strongly in cities.
> Source > Clean > One variable > Two variables > Many variables > Insight
**In Python:** pd.read_csv, df.isnull().sum(), df.describe(), sns.histplot, sns.scatterplot, sns.heatmap(df.corr()).
**Caution:** correlation does not prove cause.
? 10 | 4 | End-Sem 2024: 10 | Explain how bagging, boosting, AdaBoost and random forest improve classification accuracy.
An **ensemble** combines several models. If their errors differ, most votes will be right even when one is wrong.
**Example:** three independent classifiers, each 70% accurate. The majority is right with probability 0.7³ + 3(0.7²)(0.3) = 0.784.
**Bagging (bootstrap aggregating)**
> Data > Random samples with replacement > Train models in parallel > Vote
- Reduces variance and overfitting; suits unstable models such as deep trees.
**Boosting**
> Train weak model > Raise weight of errors > Train next > Weighted vote
- Models are trained in turn; each concentrates on earlier mistakes. Reduces bias.
**AdaBoost**
- Start with equal weights on all rows.
- Train a weak learner, find its weighted error e.
= α = ½ ln((1 − e) / e)
- With e = 0.3, α = 0.42; better models get a larger vote.
- Increase weights of misclassified rows, normalize and repeat.
- Final class = sign( Σ αt ht(x) ).
**Random forest:** bagging of decision trees, where each split looks at only a random subset of features. Trees become less alike, so the vote is stronger. It also ranks feature importance.
| Point | Bagging | Boosting | Random forest
| Training | Parallel | Sequential | Parallel
| Reduces | Variance | Bias mainly | Variance
| Data | Random samples | Reweighted | Samples and features
| Noise | Robust | Sensitive | Robust
**Cost:** more computation and less explainable than one tree.
? 7 | 4 | End-Sem 2024: 7 | Explain how a confusion matrix helps to evaluate and select models.
It compares actual and predicted classes.
| Actual | Predicted yes | Predicted no
| Yes (50) | TP = 40 | FN = 10
| No (50) | FP = 5 | TN = 45
- Accuracy = (TP + TN) / all = 85/100 = 0.85
- Precision = TP / (TP + FP) = 40/45 = 0.89
- Recall = TP / (TP + FN) = 40/50 = 0.80
- Specificity = TN / (TN + FP) = 45/50 = 0.90
- F1 = 2PR / (P + R) = 0.84
**Selecting a model**
- Disease screening: choose high recall, since a missed patient is costly.
- Spam filter: choose high precision, so real mail is not lost.
- Unbalanced classes: use F1. If 99% are genuine, a model that always says "genuine" has 99% accuracy but zero recall for fraud.
Compute it on test data or through cross validation, never on training data.
? 7 | 4 | End-Sem 2024: 7 | Describe the steps in data exploration and how they reveal insights.
> Identify variables > Univariate > Bivariate > Missing values > Outliers > Transform > New features
- **Identify variables:** target, predictors and types.
- **Univariate analysis:** shows distribution and skew.
- **Bivariate analysis:** shows which inputs relate to the target.
- **Missing values:** find whether gaps are random.
- **Outliers:** separate errors from rare events.
- **Transformation:** log or scaling to suit the model.
- **Feature creation:** such as day of the week from a date.
**Example:** for food delivery, a histogram shows most orders arrive within 40 minutes. A grouped boxplot shows Friday evenings are slowest. A new feature "peak hour" then improves prediction.
**Benefit:** better questions, cleaner data and the right model.
? 10 | 5 | End-Sem 2024: 10 | Identify the challenges of visualizing big data and their effect on analysis and decisions.
| Challenge | Meaning | Effect | Remedy
| Volume | Millions of points | Overplotting hides patterns | Aggregate, sample, density plot
| Velocity | Data changes each second | Old charts mislead | Streaming dashboards, windows
| Variety | Text, images, logs | Hard to combine | Integrate, suitable views
| High dimensions | Many variables | Relations missed | PCA, parallel coordinates
| Visual noise | Objects look alike | Reader is confused | Filter, highlight
| Information loss | Reduced data drops detail | Rare events vanish | Drill-down
| Performance | Slow drawing | Users stop exploring | Pre-computed cubes, parallel rendering
| Image change rate | Display updates too fast | Reader cannot react | Update at a readable pace
| Data quality | Errors look like facts | Wrong decision | Clean first
| Privacy | Small groups identifiable | Legal risk | Mask or group
**Effect on analysis:** analysts may see false patterns or miss true ones, and slow tools reduce the number of questions they ask.
**Effect on decisions:** a cut axis can make a 2% change look like a crash; an average can hide a failing region; delay can make a fraud alert useless.
**Example:** a map with ten million delivery points is a solid blob. A heat map by hour and area shows where riders are short, so the manager can move them.
**Good practice:** overview first, then zoom and filter, then details on demand. State the source, date and sample size.
? 10 | 5 | End-Sem 2024: 10 | Describe the main types of data visualization techniques.
| Purpose | Technique | Example
| Compare | Bar, column chart | Sales by city
| Trend | Line, area chart | Daily users
| Relation | Scatter, bubble | Price versus demand
| Distribution | Histogram, boxplot | Exam marks
| Share | Pie, stacked bar, treemap | Budget split
| Location | Choropleth, point map | Cases by district
| Density | Heat map | Clicks by hour
| Hierarchy | Tree, sunburst | Company structure
| Network | Node-link graph | Social links
| Many variables | Parallel coordinates, radar | Car comparison
| Text | Word cloud | Common review words
**Details of five**
- **Line chart:** joins points over time; shows trend and season.
- **Boxplot:** shows median, quartiles and outliers together.
- **Heat map:** colour shows value over two dimensions; suits big data because it groups points.
- **Treemap:** nested rectangles sized by value; suits large hierarchies.
- **Network graph:** nodes and links; finds groups and influencers.
**By dimension:** 1D (list), 2D (map), 3D (medical scan), temporal, multidimensional, tree and network.
**By interaction:** static (print), dynamic (updates), interactive (filter, zoom, drill-down).
**Choosing:** begin with the question, then the data type, then the audience. Use a pie only for a few parts and avoid 3D effects.
Sketch at least four of these.
? 8 | 5 | End-Sem 2024: 8 | Explain how Tableau supports visualization, with its advanced features.
**Tableau** is a visual analytics tool that turns drag-and-drop actions into database queries and charts.
> Connect data > Drag fields > Choose chart > Dashboard > Story > Publish
**Basic support**
- Connects to Excel, SQL, Hadoop and cloud sources.
- Splits fields into **dimensions** (categories) and **measures** (numbers).
- **Show Me** suggests suitable charts.
- Live connection, or fast in-memory extract.
**Advanced features**
- **Calculated fields:** for example SUM([Profit]) / SUM([Sales]).
- **Level of detail expressions:** fix the grain, such as { FIXED [Customer] : SUM([Sales]) }.
- **Parameters:** let the user change a value.
- **Dashboard actions:** clicking a map filters other charts.
- **Maps, clustering, forecasting and trend lines.**
- **R and Python integration.**
- **Row-level security** when shared through Tableau Server.
**Example:** a retail dashboard has a state map, a monthly line and a product bar. Clicking Maharashtra updates all three and shows falling profit in one category.
**Limits:** licence cost and limited data preparation.
? 8 | 5 | End-Sem 2024: 8 | Describe the Google Chart API and how developers use it.
**Google Charts** is a free JavaScript library that draws interactive charts in the browser.
**Features**
- Many types: line, bar, pie, geo, timeline, gauge, treemap.
- Uses HTML5 and SVG, so it needs no plug-in and works across browsers.
- **DataTable** is one common data format for all charts.
- Tooltips, zoom, animation and events.
- **Dashboards and controls:** range sliders and filters.
- Can load live data from Google Sheets or a server.
**Steps:** load the library, prepare a DataTable, set options, draw.
= google.charts.load('current', {packages: ['corechart']});
= google.charts.setOnLoadCallback(draw);
= var d = google.visualization.arrayToDataTable([['Month', 'Sales'], ['Jan', 100], ['Feb', 140]]);
= new google.visualization.LineChart(document.getElementById('c')).draw(d, {title: 'Sales'});
**Dynamic charts:** fetch new data on a timer and call draw() again. **Interactive:** listen for the 'select' event and open details.
**Limits:** needs internet to load, less design freedom than D3.js, and very large data must be aggregated first.
| Google Charts | D3.js
| Ready-made, quick | Full control
| Little code | More code
? 10 | 6 | End-Sem 2024: 10 | Explain how financial data analytics uses big data to gain insight, manage risk and improve decisions.
Financial analytics studies transactions, markets and customer data to guide money decisions.
> Payments, markets, news > Kafka > Spark > Models > Dashboard, alert, action
**Generating insight**
- Customer segments and lifetime value from spending.
- News and social media sentiment with NLP.
- Profit by product and branch.
**Managing risk**
- **Fraud:** score each card payment in milliseconds from place, amount and device.
- **Credit risk:** estimate the chance of default from income, history and behaviour.
- **Market risk:** simulate thousands of cases to find Value at Risk.
- **Compliance:** find patterns of money laundering.
**Improving decisions**
- Approve loans faster and more consistently.
- Algorithmic trading and portfolio balance.
- Personal offers and cash flow forecasts.
| Technology | Role
| HDFS, data lake | Store years of history
| Kafka, Flink | Real-time stream
| Spark MLlib | Train on large data
| HBase | Fast customer lookup
| Tableau | Reports
**Example:** a card is used in Pune and ten minutes later in London. The stream engine compares the distance and time, gives a high risk score and blocks the payment.
**Benefits:** lower loss, speed, better service. **Challenges:** privacy, regulation, biased models, old systems and the need to explain a refusal.
? 10 | 6 | End-Sem 2024: 10 | Explain how Semantria helps to gather and analyse large volumes of unstructured data.
**Semantria** is a cloud text and sentiment analysis service from Lexalytics, offered through an API and an Excel add-in. It turns unstructured text into structured data.
> Reviews, posts, surveys > Send to API > NLP engine > Sentiment, themes, entities > Dashboard or Excel
**How it streamlines collection**
- Accepts text from surveys, e-mail, reviews and social media through one interface.
- Processes documents in batches, so thousands are handled without manual reading.
- Returns structured output (JSON or spreadsheet columns) ready for BI tools.
**Main features**
| Feature | What it gives
| Sentiment analysis | Positive, negative, neutral with a score
| Entity extraction | People, brands, places
| Theme extraction | Main topics
| Categorization | Sorting into chosen groups
| Summarization | Short version of a text
| Many languages | Global feedback
| Custom configuration | Industry words and rules
**Example:** a hotel chain sends 50,000 reviews. The result shows positive sentiment for "location" but negative for "check-in". Management adds staff at the desk and measures the change next month.
**Benefits:** speed, consistent scoring, no need to build an NLP model, early warning of complaints.
**Limits:** sarcasm and mixed language are hard, it costs by usage, and sending customer text to a cloud needs consent. It analyses text supplied to it, so a separate tool may be needed to scrape websites.
? 7 | 6 | End-Sem 2024: 7 | Explain how Apache HBase supports storage and retrieval of big data.
**HBase** is a distributed, column-oriented NoSQL database on HDFS, modelled on Google Bigtable.
**Data model:** row key → column family → column → timestamped value. Empty cells take no space.
> Client > ZooKeeper finds server > RegionServer > MemStore + HFile on HDFS
- **HMaster:** assigns regions and handles failover.
- **RegionServer:** serves a range of row keys.
- **Write:** goes to the write-ahead log and MemStore, then is flushed to an HFile. Fast, because it appends.
- **Read:** checks memory, block cache, then HFiles; Bloom filters skip files that cannot hold the row.
- **Scaling:** a region that grows too large is split automatically.
- **Safety:** HDFS keeps three copies.
**Example:** a messaging app uses userID_time as the row key and fetches a user's latest messages in milliseconds.
**Limits:** no joins or full SQL; a poor row key overloads one server.
? 7 | 6 | End-Sem 2024: 7 | Explain how Mozenda filters and extracts data.
**Mozenda** is a cloud web-scraping tool that collects data from websites without programming.
> Choose site > Build agent by clicking > Run in cloud > Filter and clean > Export
- **Agent Builder:** the user points at items such as name and price; the tool records the steps.
- **Web Console:** runs, schedules and monitors agents and stores collections.
- **Handles** lists, multiple pages, forms, images and PDF files.
- **Filtering:** keep only needed fields, apply conditions, remove duplicates, refine text.
- **Export:** CSV, Excel, XML, JSON, or by API.
**Example:** a shop tracks prices of 500 products on rival sites each morning, keeps only items cheaper than its own, and sends the list to Excel.
**Benefits:** no code, scheduled, scalable. **Limits:** paid, breaks when a page layout changes, and must respect the site's terms and privacy law.
? 6 | 3 |  | Explain the steps in linear regression analysis using R.
> Load > Explore > Split > Fit > Check > Predict
**Example:** hours studied and score.
= d <- data.frame(hours = c(1,2,3,4,5), score = c(2,4,5,4,5))
= plot(d$hours, d$score) ; cor(d$hours, d$score)
= m <- lm(score ~ hours, data = d)
= summary(m)
= predict(m, data.frame(hours = 6))
- **Explore:** the scatter plot should look roughly straight.
- **Fit:** lm() gives intercept 2.2 and slope 0.6, so score = 2.2 + 0.6 × hours.
- **Check:** summary shows p-values and R² = 0.60; plot(m) shows residuals, which should have no pattern.
- **Predict:** for 6 hours the score is 5.8.
**With real data:** split into training and test sets first, and report RMSE on the test set.
? 6 | 3 |  | Write a note on model planning and model building in the data analytics lifecycle.
**Phase 3, model planning:** decide how to solve the problem.
- Explore data and relations between variables.
- Select important variables.
- Choose candidate methods: regression, classification, clustering, association.
- Tools: R, SQL, SAS.
**Phase 4, model building:** create and test the model.
- Make training, validation and test sets.
- Run the model, adjust its settings.
- Ask: is it accurate, sensible and robust enough?
- Tools: R, Python, Spark MLlib.
| Planning | Building
| Which method? | Does it work?
| Output: plan, variables | Output: tested model
**Example, churn:** planning finds that complaints and usage matter and picks logistic regression; building trains it on 80% of customers and tests on 20%.
If the result is weak, return to planning or data preparation.
? 6 | 3 |  | Explain the steps in data preparation for data analysis.
Data preparation is phase 2 of the lifecycle and usually takes the most time.
> Sandbox > Extract, load, transform > Learn the data > Clean > Condition > Survey and visualize
- **Prepare a sandbox:** a separate work area, so live systems are safe.
- **ELT or ETL:** bring data in and transform it.
- **Learn the data:** list what is available and what is missing.
- **Clean:** missing values, duplicates, wrong types, outliers.
- **Condition:** join tables, standardize units, create variables.
- **Survey and visualize:** check ranges and patterns.
**Example:** "12/5/25" and "2025-05-12" are changed to one date format before joining sales with weather.
**Tools:** R, Python, Spark, OpenRefine.
? 6 | 3 |  | Explain the concept of MapReduce with a diagram.
**MapReduce** processes large data in parallel on a cluster through two functions.
> Input splits > Map > Shuffle and sort > Reduce > Output
**Word count of "big data" and "big ideas"**
| Stage | Result
| Map 1 | (big, 1), (data, 1)
| Map 2 | (big, 1), (ideas, 1)
| Shuffle | big: [1, 1]; data: [1]; ideas: [1]
| Reduce | (big, 2), (data, 1), (ideas, 1)
- **Map** turns each record into key-value pairs.
- **Shuffle** brings equal keys together.
- **Reduce** combines the values of each key.
- An optional **combiner** adds locally to cut network traffic.
**Strengths:** scales, moves code to data, reruns failed tasks. **Limits:** writes to disk between steps, slow for repeated passes; Spark is faster.
**In data cleaning:** map can reject bad rows and reduce can remove duplicates.
? 6 | 4 |  | Explain the random subsampling method of dataset partitioning.
**Random subsampling** repeats the holdout method k times with a new random split each time and averages the results.
> Shuffle > Split 70/30 > Train > Test > Repeat k times > Average
= Accuracy = (1/k) Σ acc(i)
**Example,** k = 5: accuracies 0.82, 0.86, 0.84, 0.80, 0.88 give an average of 0.84.
| Method | Idea | Weakness
| Holdout | One split | Depends on luck
| Random subsampling | Many random splits | Some rows never tested, others often
| k-fold cross validation | Each row tested once | k trainings
**Advantages:** more reliable than one holdout; the size of the test set is free to choose.
**Limits:** test sets overlap; rare classes may be missed, so use stratified splits.
**In R:** sample(nrow(d), 0.7 * nrow(d)) inside a loop.
? 6 | 4 |  | Explain the working of the random forest algorithm.
A **random forest** is a group of decision trees whose votes are combined.
> Bootstrap samples > Grow trees with random features > Each tree predicts > Majority vote
- Draw B samples of the data with replacement.
- Grow one tree on each. At every split, consider only a random subset of features (often √p of p).
- Classification: majority vote. Regression: average.
**Why two kinds of randomness:** trees become different, so their errors cancel.
**Example:** 100 trees judge a loan; 72 say "safe", so the answer is safe.
**Out-of-bag test:** about 37% of rows are left out of each sample and can test that tree.
**Advantages:** accurate, resists overfitting, shows feature importance, handles many variables.
**Limits:** harder to explain than one tree, more memory, slower prediction.
? 6 | 5 |  | Write short notes on Candela and D3.js.
**Candela** is an open-source set of web visualization components from Kitware, part of the Resonant platform.
- Gives one common way to use several chart libraries, such as Vega-based charts, LineUp and UpSet.
- Usable from JavaScript, Python and R.
- Ready components: scatter plot, bar, histogram, line chart, Gantt.
- Good for quick, reusable charts in data science pages.
**D3.js** (Data-Driven Documents) is a JavaScript library that binds data to page elements.
= d3.select("svg").selectAll("circle").data([5, 10, 15]).join("circle").attr("r", d => d);
- Works with SVG, HTML and Canvas.
- Has scales, axes, transitions, maps and force layouts.
- Gives full control over design and interaction.
| Point | Candela | D3.js
| Level | Ready components | Low-level tools
| Learning | Easier | Harder
| Freedom | Limited | Very high
? 6 | 6 |  | Write a note on data collection tools: Semantria and Sentiment Analysis tools.
**Semantria** is a cloud text analysis service from Lexalytics, used through an API or Excel add-in.
- Takes reviews, surveys and posts.
- Returns sentiment score, themes, entities and categories.
- Example: 10,000 hotel reviews show that "check-in" is the main complaint.
**Sentiment analysis tool:** software that decides whether text is positive, negative or neutral.
> Collect text > Clean > Tokenize > Classify > Score > Report
- **Lexicon-based:** counts positive and negative words.
- **Machine learning:** Naive Bayes, LSTM or BERT trained on labelled text.
- Example: "Great camera but poor battery" is positive for camera and negative for battery.
**Uses:** brand tracking, product feedback, early warning of complaints.
**Limits:** sarcasm, mixed languages, slang.
? 5 | 6 |  | Explain the Scraper data extraction tool.
**Scraper** is a simple Chrome browser extension that copies tables and lists from a web page into a spreadsheet.
> Open page > Select one item > "Scrape similar" > Check > Export
- Finds similar items by their XPath, the address of an element in the page.
- The user can edit the XPath and choose columns.
- Exports to Google Sheets or the clipboard.
**Example:** select one row in a list of colleges, and all rows with name and city are taken.
**Advantages:** free, no code, quick for small jobs. **Limits:** one page at a time, no scheduling, weak on pages that load by script.
Respect the site's terms and robots rules.
? 6 | 6 |  | Discuss applications of big data analytics in retail.
Retail analytics uses sales, web and customer data to sell better and waste less.
- **Recommendation:** "bought together" items by association rules.
- **Demand forecasting:** right stock for season, weather and festival.
- **Dynamic pricing:** change price with demand and rivals.
- **Customer segments:** offers by spending and habit.
- **Store layout:** heat maps of customer movement.
- **Inventory:** automatic reorder, fewer empty shelves.
- **Fraud and theft:** unusual returns.
- **Sentiment:** reviews guide product choice.
> Bills, clicks, reviews > Data lake > Models > Offers, stock, price
**Example:** before the monsoon, sales history and forecasts tell a chain to move umbrellas to Konkan stores first.
**Benefits:** more sales, less waste, loyal customers. **Challenges:** privacy, joining online and store data.
? 7 | 6 |  | Compare Apache HBase and CouchDB in data model, scalability and use cases.
**HBase:** column-family store on HDFS, modelled on Bigtable. **CouchDB:** document store that keeps JSON and speaks HTTP.
| Point | HBase | CouchDB
| Data model | Row key, column families | JSON documents
| CAP leaning | Consistency | Availability
| Consistency | Strong for each row | Eventual between copies
| Access | Java API, shell | REST over HTTP
| Query | By row key, scan | Views by MapReduce, Mango
| Scaling | Regions split over many servers, to petabytes | Copies and shards in a cluster, moderate size
| Update control | Row-level atomic | MVCC, revision numbers
| Offline sync | No | Yes, two-way replication
| Needs | Hadoop, ZooKeeper | Single simple server
**Scalability:** HBase adds RegionServers and splits tables automatically, so billions of rows are normal. CouchDB scales reads by replication and is easy to spread over places, but is not meant for petabyte scans.
**HBase is better for:** sensor history, message stores, time series, fast lookups with heavy writes.
**CouchDB is better for:** mobile and field apps that work offline and sync later, content systems, changing document shapes.
**Example:** a health worker's app saves forms in CouchDB without network and syncs in town. A telecom firm stores billions of call records in HBase.
? 8 | 3 |  | Differentiate between K-means and hierarchical clustering. Which R function is used for K-means?
| Point | K-means | Hierarchical
| Number of clusters | K fixed first | Not needed; cut the tree
| Method | Moves centres repeatedly | Merges or splits step by step
| Result | Flat groups | Dendrogram
| Speed | Fast, suits large data | Slow, about n² memory
| Repeat run | May differ with start | Same result
| Cluster shape | Round, similar size | Depends on linkage
| Undo a step | Points can change group | A merge is final
**R function: kmeans()**
= set.seed(1)
= x <- scale(iris[, 1:4])
= k <- kmeans(x, centers = 3, nstart = 25)
= k$size ; k$centers ; k$tot.withinss
= table(k$cluster, iris$Species)
- **centers:** number of clusters. **nstart:** number of random starts; the best is kept. **iter.max:** maximum rounds.
- **Output:** cluster (group of each row), centers, withinss (spread), size.
- Use scale() first, so that large units do not dominate.
- set.seed() makes the result repeatable.
**Choosing K:** plot tot.withinss for K = 1 to 10 and find the elbow.
**Hierarchical in R**
= h <- hclust(dist(x), method = "ward.D2") ; plot(h) ; cutree(h, 3)
**Choice:** K-means for many rows; hierarchical for a small data set where the structure itself is of interest.
? 5 | 3 |  | How is MapReduce integrated with R for big data processing?
R normally holds data in memory on one machine; Hadoop supplies storage and parallel work.
**Ways to connect**
- **RHadoop:** packages rmr2 (MapReduce), rhdfs (files), rhbase (HBase).
- **RHIPE:** runs R functions as map and reduce steps.
- **Hadoop Streaming:** R scripts read standard input and write key-value pairs.
- **SparkR, sparklyr:** the modern choice.
> R script > rmr2 > Map tasks in R > Shuffle > Reduce tasks in R > HDFS > Result in R
= mapreduce(input = to.dfs(1:1000), map = function(k, v) keyval(v %% 2, v), reduce = function(k, vv) keyval(k, sum(vv)))
This adds odd and even numbers separately.
**Benefit:** R's statistics on data larger than memory. **Limits:** R must be on every node; slow for repeated passes.
? 5 | 4 |  | Which R functions summarize a dataset?
| Function | Shows
| summary(d) | Minimum, quartiles, mean, maximum, NA count
| str(d) | Type and first values of each column
| dim(d), nrow(d), names(d) | Size and column names
| head(d), tail(d) | First and last rows
| mean, median, sd, var, quantile | Single statistics
| table(d$x) | Counts of categories
| aggregate(y ~ g, d, mean) | Mean by group
| colSums(is.na(d)) | Missing values
**Example**
= summary(c(10, 20, 30, 40, 100))
gives minimum 10, first quartile 20, median 30, mean 40, third quartile 40 and maximum 100. The mean above the median hints at an outlier.
**Packages:** dplyr (group_by, summarise), psych::describe, skimr::skim.
? 7 | 4 |  | Identify signs of model overfitting from cross-validation metrics.
**Overfitting:** the model learns noise in the training data and fails on new data.
**K-fold cross validation:** split into k parts; train on k − 1, test on the remaining one, and rotate.
**Signs**
- Training score is much higher than the validation score.
- Validation scores vary widely between folds.
- Validation error rises while training error keeps falling.
- A more complex model gives no better validation score.
- Test score is well below the cross-validation average after long tuning.
**Example**
| Model | Training accuracy | Fold accuracies | Mean | SD
| Deep tree | 0.99 | 0.78, 0.91, 0.70, 0.88, 0.73 | 0.80 | 0.08
| Pruned tree | 0.87 | 0.85, 0.86, 0.84, 0.86, 0.84 | 0.85 | 0.01
The deep tree overfits: a gap of 0.19 and large spread. Choose the pruned tree.
**Remedies:** more data, simpler model, pruning, regularization, fewer features, bagging, early stopping.
**Caution:** if both scores are low, it is underfitting. Scale and select features inside each fold, or information leaks.
? 8 | 5 |  | Analyse the limitations of conventional visualization tools for big data.
**Conventional tools:** tables, line, bar and pie charts, histograms, scatter plots, made in tools such as Excel.
| Limitation | Effect with big data
| Row limits | An Excel sheet holds 1,048,576 rows
| Memory of one machine | Slow or crashes
| Overplotting | A million points form one blob
| Few dimensions | Usually only two or three variables
| Structured data only | Text, images, logs are left out
| Static output | No zoom, filter or drill-down
| Batch refresh | Cannot follow live streams
| Manual work | Charts rebuilt by hand
| Weak sharing | Many versions of one file
**Example:** 50 million delivery records cannot open in a spreadsheet. A sample of 1,000 rows opens but hides the few districts where delays are serious.
**Solutions**
- Aggregate, bin or sample before drawing: heat map, hexbin.
- Process in Spark or a warehouse and send only the result to the screen.
- Use interactive tools: Tableau, Power BI, D3.js.
- New forms: treemap, network graph, parallel coordinates.
- Live dashboards with streaming data.
**Analysis:** conventional charts are still best for a small, final summary. The trouble is not the bar chart itself, but feeding raw big data to it.
? 8 | 5 |  | Identify the key challenges of integrating real-time big data into a dashboard.
> Sources > Kafka > Flink or Spark > Fast store > API or WebSocket > Dashboard
| Challenge | Explanation | Remedy
| Latency | Each step adds delay | In-memory store, fewer steps
| Velocity | Thousands of events a second | Partition, back-pressure
| Mixed formats | Logs, sensors, JSON | Schema registry
| Late or repeated events | Wrong totals | Event time, watermarks, idempotent writes
| Screen refresh | Users cannot read values that flicker | Update every 1 to 5 seconds
| Slow drawing | Browser freezes | Aggregate, send only changes
| Joining with history | Old and new stores differ | Lambda or Kappa design
| Failure | Screen shows old data as new | Show "last updated", alerts
| Security | Live private data | Role-based access, masking
| Cost | Always running | Auto-scaling
**Example:** a food delivery dashboard shows orders per minute. An order sent from a phone without network arrives 3 minutes late; a watermark lets the count for that minute be corrected.
**Design advice**
- Ask which decision truly needs live data; daily figures can stay in batch.
- Show few KPIs, a trend line and clear alert limits.
- Mark missing data instead of drawing zero.
? 7 | 6 |  | What causes delays in a supply chain, and how can big data analytics help?
**Key causes**
- Supplier shortage or late raw material.
- Wrong demand forecast.
- Transport trouble: traffic, weather, breakdown.
- Port and customs waiting.
- Slow warehouse picking.
- Poor information sharing between partners.
**How analytics isolates and addresses them**
| Technique | Use
| GPS and sensor tracking | Shows where goods stop
| Descriptive dashboard | Average time at each stage
| Diagnostic analysis | Links delay with route, supplier, weather
| Predictive model | Warns of late orders
| Optimization | Better routes and stock levels
| Supplier scoring | Finds unreliable sources
> Collect stage times > Find slowest stage > Find cause > Act > Measure
**Example:** deliveries take 6 days, not 4. Stage data shows 2 days lost at one hub, only on Mondays. Weekend goods pile up there, so an extra Sunday shift clears them.
**Benefits:** faster delivery, less stock, lower cost. **Challenges:** partners' data in different formats, trust and privacy.
`;
