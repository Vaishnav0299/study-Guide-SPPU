(window.NOTES=window.NOTES||{}).dc=String.raw`
@ 1
A distributed system is a set of independent computers that work together over a network and look like one system to the user. Google Search and UPI payments are everyday examples.
**Why.** Share resources, scale out by adding machines and keep working when one fails.
**What makes it hard.** No shared clock, no shared memory, messages can be late or lost, and parts can fail independently.
**AI link.** Large data and models exceed one machine, so data and computation are split over many nodes and results are combined.
@ 2
**Distributed file systems.** GFS and HDFS split a file into large blocks, keep three copies by default, and let one master hold the metadata.
**Replication.** Eager updates every copy before the commit: consistent but slow. Lazy commits first and copies later: fast but briefly stale. Quorum waits for enough copies: if W + R > N, every read meets the latest write.
**Consistency.** Strong: every read sees the latest write. Eventual: copies agree after some time. Causal, read-your-writes and consistent prefix lie between them.
**Indexing.** A distributed hash table finds the node for a key by hashing. An inverted index maps each word to the documents containing it.
@ 3
**Consensus.** Nodes must agree on one value even if some crash. Paxos, RAFT and ZAB need a majority: 5 nodes survive 2 failures.
**Fault tolerance.** Replicate, detect failures with heartbeats, save checkpoints and restart from them.
**Load balancing.** Weighted round robin follows fixed server weights. Least connection follows current load. Central balancers are simple but can fail; distributed ones scale but see only part of the state.
**AI for scheduling.** Reinforcement learning learns by reward which server to use. Genetic algorithms search for a good task-to-machine mapping.
@ 4
**Data parallelism.** Every worker has the full model and a different slice of data. **Model parallelism.** The model itself is split over workers.
**Federated learning.** Data stays on phones or in hospitals; only model updates travel.
**All-Reduce.** Workers sum gradients among themselves without a central server.
**Hogwild.** Threads update shared weights without locks; works when updates rarely overlap.
**Elastic Averaging SGD.** Workers explore on their own but are pulled towards a shared centre, like a spring.
**Spark.** Keeps data in memory across steps, which suits iterative learning.
@ 5
**Frameworks.** Hadoop: disk-based batch. Spark: in-memory batch and micro-batch. Storm, Samza, Flink: continuous streams.
**Flynn's classes.** SISD: one instruction, one data item. SIMD: one instruction, many data items (GPU). MISD: many instructions on one stream (rare). MIMD: many of both (clusters).
**Ingestion.** Batch at intervals, streaming as events occur, or a lambda mix of both.
**Real-time versus streaming.** Real-time stresses an answer within a time limit. Streaming stresses continuous computation over endless data.
@ 6
**Why it is hard.** Many machines and links give attackers many entry points, and insiders already have access.
**Protect data in transit.** TLS encrypts, PKI proves identity through certificates, a VPN makes a private tunnel.
**Protect privacy.** Differential privacy adds noise, homomorphic encryption computes on encrypted data, and SMPC computes a joint result without revealing inputs.
**Detect attacks.** Anomaly detection learns normal data and flags deviations. Behaviour-based detection (UEBA) learns how each user or device acts. Threat hunting searches for hidden attackers before an alert.
? 6 | 1 | In-Sem 2025: 6, In-Sem 2024: 5 | Explain issues in data storage and retrieval in distributed computing and AI, and their effect on performance.
- **Volume and scalability:** data outgrows one node; poor partitioning creates hot spots that slow all queries.
- **Consistency:** copies may differ; keeping them in step adds write delay.
- **Availability and faults:** node failure can lose data; replication protects it but uses more storage.
- **Latency:** remote reads and network hops slow training; keep computation near data.
- **Indexing and retrieval:** queries over many shards must be merged; the slowest shard decides the time.
- **Heterogeneity:** text, images and tables need different formats and stores.
- **Security:** more copies and links need encryption and access control.
**Effect:** lower throughput, longer response time, idle GPUs waiting for data and higher cost.
**Remedies:** sharding, caching, replication, compression and columnar formats such as Parquet.
? 6 | 1 | In-Sem 2025: 6 | Explain the relationship between middleware and the three-tier architecture, with a diagram.
**Middleware** is software between the operating system and applications that hides distribution and offers communication, naming, security and transactions.
**Three tiers:** presentation (user interface), application (business logic), data (database).
> Client: presentation tier > Middleware: HTTP, RPC, API gateway > Application tier > Middleware: JDBC, message queue > Data tier
| Part | Role | Example
| Presentation | Input and display | Browser, mobile app
| Application | Rules and processing | Java or Python service
| Data | Store and retrieve | MySQL, MongoDB
| Middleware | Connects the tiers | RPC, Kafka, web server
**Relation:** the tiers define what each part does; middleware defines how they talk. It gives transparency, load balancing, security and lets one tier change without the others.
**Example:** in online shopping the app calls an API gateway, the order service applies rules, and a connection pool reaches the database.
? 6 | 1 | In-Sem 2024: 6 | Write notes on distributing computational tasks and communication overhead.
**Distributing tasks:** splitting a job into smaller parts that run on several nodes at once.
> Decompose > Assign > Execute in parallel > Synchronize > Combine
- **Data parallelism:** same operation on different data. **Task parallelism:** different operations.
- Scheduling should balance load and place tasks near their data.
- Example: MapReduce counts words on each block, then adds the counts.
**Communication overhead:** time and resources spent exchanging messages, not computing.
- **Causes:** latency, limited bandwidth, serialization, synchronization.
- **Effect:** speed-up stops growing as more nodes are added.
= Total time = computation time / nodes + communication time
- **Reduce it by** batching messages, compression, data locality, asynchronous updates and coarser tasks.
? 5 | 1 | In-Sem 2024: 5 | Explain the characteristics of distributed systems.
- **Resource sharing:** hardware, data and services are shared.
- **Concurrency:** many processes run at the same time.
- **Scalability:** grows by adding nodes.
- **Fault tolerance:** continues despite partial failure.
- **Transparency:** hides location, replication, failure and migration.
- **Openness:** standard interfaces allow different systems to join.
- **No global clock:** nodes coordinate only by messages.
- **Heterogeneity:** different hardware, OS and networks.
**Example:** a cloud drive keeps files available from any device even if one server fails.
? 5 | 1 | In-Sem 2024: 5 | Explain the goals of distributed systems.
- **Make resources accessible:** share printers, storage and data easily and safely.
- **Distribution transparency:** appear as one system.
| Transparency | Hides
| Access | Difference in data form and access
| Location | Where a resource is
| Migration, relocation | Movement of a resource
| Replication | Existence of copies
| Concurrency | Sharing with other users
| Failure | Failure and recovery
- **Openness:** follow standard rules, so parts can be replaced.
- **Scalability:** in size, geography and administration.
- **Reliability and performance:** stay available and respond fast.
? 5 | 1 | In-Sem 2024: 5 | Explain the use of AI and data science in predictive maintenance.
Predictive maintenance forecasts equipment failure so that repair happens just before it is needed.
> Sensors > Edge filtering > Distributed storage > ML model > Alert > Repair
- **Data:** vibration, temperature, pressure and past failures from many machines.
- **Distributed role:** edge nodes filter data locally; clusters train on data from all plants.
- **Models:** classification (will it fail?), regression (remaining useful life), anomaly detection.
- **Example:** rising vibration in a turbine bearing predicts failure within days.
- **Benefits:** less downtime, lower cost, longer life, better safety.
? 5 | 1 | In-Sem 2025: 5 | Explain the features and characteristics of distributed pervasive computing.
Pervasive (ubiquitous) systems place small, often mobile and battery-powered devices throughout the environment.
- **Context awareness:** adapts to location, time and activity.
- **Ad hoc composition:** devices join and leave freely.
- **Embedded and invisible:** works in the background with little user control.
- **Wireless and mobile:** connections change often.
- **Limited resources:** small power, memory and processing.
- **Default sharing:** devices easily exchange information.
**Examples:** smart homes, wearable health monitors and sensor networks. **Challenges:** privacy, power and unstable links.
? 5 | 1 | In-Sem 2025: 5 | Enumerate the types of distributed systems.
**Distributed computing systems**
- **Cluster:** similar computers on a fast local network acting as one.
- **Grid:** different computers from many organizations.
- **Cloud:** resources rented on demand.
**Distributed information systems**
- **Transaction processing:** all-or-nothing operations with ACID properties, as in banking.
- **Enterprise application integration:** applications exchange data through middleware.
**Distributed pervasive systems**
- Smart homes, health monitoring and sensor networks.
? 4 | 1 | In-Sem 2025: 4 | Summarize the main distributed system models.
- **Physical model:** the hardware and network: early, internet-scale and cloud systems.
- **Architectural model:** how parts are arranged. **Client-server** is simple but the server can be a bottleneck; **peer-to-peer** has equal nodes and scales well.
- **Interaction model:** timing. **Synchronous** systems have known time limits; **asynchronous** ones do not.
- **Failure model:** kinds of fault: omission, crash, timing and arbitrary (Byzantine).
- **Security model:** threats to processes and channels, and the protection used.
? 4 | 1 | In-Sem 2025: 4 | Give an overview of Intelligent Transportation Systems: components and objectives.
ITS uses sensing, communication and AI to make transport safer and smoother.
**Components:** roadside sensors and cameras, vehicle units with GPS, communication networks (V2V, V2I), a control centre with analytics, and user apps.
**Objectives:** reduce congestion and accidents, cut travel time and emissions, and give live information.
**Example:** edge nodes at junctions count vehicles and adjust signal timing, while the cloud predicts city-wide traffic.
? 4 | 1 | In-Sem 2024: 4 | Explain AI and data science in healthcare and medical diagnostics.
- **Image diagnosis:** CNNs find tumours or fractures in scans.
- **Risk prediction:** models use records to predict disease or readmission.
- **Remote monitoring:** wearables send alerts through edge devices.
- **Drug discovery and personalized treatment:** large-scale parallel analysis.
**Distributed role:** hospitals train a shared model by federated learning, so patient data stays local. **Challenges:** privacy, bias and data quality.
? 6 | 2 | In-Sem 2024: 6, In-Sem 2025: 6 | Explain eager, lazy and quorum-based replication.
**Eager (synchronous):** all replicas are updated inside the transaction, before the commit is confirmed.
**Lazy (asynchronous):** one replica commits first; the others are updated later.
| Point | Eager | Lazy
| Consistency | Strong | Eventual
| Write speed | Slow | Fast
| Availability | A failed copy can block writes | Writes continue
| Data loss risk | Very low | Recent updates may be lost
| Use | Banking | Social media feeds
**Quorum-based:** a write must reach W copies and a read must ask R copies out of N.
= W + R > N, and W > N / 2
Example: N = 5, W = 3, R = 3. As 6 > 5, every read overlaps the latest write, and two failed copies are tolerated.
The 2025 paper asked for any two; the 2024 paper for eager and lazy.
? 6 | 2 | In-Sem 2024: 6, In-Sem 2025: 5 | Explain consistency models and their types. Why is consistency important?
A consistency model is a contract stating which values a read may return when data is replicated.
- **Strong:** every read returns the latest write. Example: bank balance.
- **Eventual:** if updates stop, all copies become equal in time. Example: like counts.
- **Causal:** related operations are seen in the same order. Example: a reply never appears before its question.
- **Read-your-writes:** a user always sees their own updates. Example: an edited profile.
- **Consistent prefix:** reads see writes in order, with no gaps. Example: match scores.
> Strong: slower, safer > Causal > Read-your-writes, prefix > Eventual: faster, looser
**Importance:** prevents wrong decisions, double spending and confusion, and keeps replicas correct. Stronger models cost latency and availability, as the CAP theorem explains.
? 6 | 2 | In-Sem 2025: 6, In-Sem 2024: 4 | Explain message brokers and stream processing.
**Message broker:** middleware that receives messages from producers, stores them and delivers them to consumers.
> Producers > Broker: queues or topics > Consumers
- **Point-to-point:** one consumer gets each message. **Publish-subscribe:** all subscribers get it.
- **Benefits:** loose coupling, buffering of peaks, reliable delivery.
- **Examples:** RabbitMQ, Kafka, ActiveMQ.
**Stream processing:** computing on events as they arrive, not after storing them.
- Works on **windows**: tumbling, sliding or session.
- Keeps **state** and offers at-least-once or exactly-once processing.
- **Examples:** Flink, Storm, Spark Structured Streaming.
**Together:** card payments enter Kafka, Flink checks each within milliseconds, and suspicious ones trigger an alert.
? 5 | 2 | In-Sem 2024: 5 | Differentiate between HDFS and GFS.
| Point | HDFS | GFS
| Developer | Apache, for Hadoop | Google, internal
| Master | NameNode | Master
| Workers | DataNodes | Chunkservers
| Default block | 128 MB | 64 MB chunk
| Writes | One writer, append | Record append by many clients
| Language | Java | C++
| Availability | Open source | Proprietary
| Log | Edit log, FsImage | Operation log, checkpoints
**Common:** both keep three replicas by default, separate metadata from data, and suit large files read in sequence.
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 4 | Differentiate between AWS, Microsoft Azure and Google Cloud Platform.
| Point | AWS | Azure | GCP
| Launched | 2006 | 2010 | 2008
| Compute | EC2 | Virtual Machines | Compute Engine
| Object storage | S3 | Blob Storage | Cloud Storage
| Serverless | Lambda | Functions | Cloud Functions
| Analytics | Redshift | Synapse | BigQuery
| ML platform | SageMaker | Azure ML | Vertex AI
| Strength | Widest range of services | Microsoft and hybrid integration | Data analytics and AI
The 2024 question asked only for AWS and Azure.
? 5 | 2 | In-Sem 2025: 5 | Explain distributed hash tables and distributed inverted indexing.
**Distributed hash table:** spreads key-value pairs over nodes. A hash gives each key an ID, and the responsible node stores it.
- Consistent hashing moves few keys when a node joins or leaves.
- In Chord, a lookup takes about log N hops.
- Example: hash("song.mp3") = 42, stored on the first node with ID ≥ 42. Used in BitTorrent.
**Distributed inverted index:** maps each term to the documents that contain it, split over nodes.
= "cloud" → {D1, D4, D9}; "data" → {D1, D7}
- **By document:** each node indexes its own documents; queries go to all.
- **By term:** each node holds some terms; queries go to few.
- Used in Elasticsearch and web search.
? 4 | 2 | In-Sem 2025: 4 | Why is the Google File System needed, and how does it work?
**Need:** store very large files on many cheap machines that fail often, with high throughput for sequential reads and appends.
**Working**
> Client asks master > Master returns chunk locations > Client reads or writes with chunkservers
- Files are split into 64 MB chunks, each with three replicas.
- The master holds only metadata, so data does not pass through it.
- For writes, a primary replica fixes the order and the others follow.
- Heartbeats detect failures and lost chunks are copied again.
? 4 | 2 | In-Sem 2024: 4 | Explain cluster computing.
Cluster computing connects similar computers through a fast local network so that they work as one system.
> User > Head node: scheduler > Compute nodes > Shared storage
- **Types:** high-performance, load-balancing, high-availability.
- **Benefits:** speed, scalability, lower cost than a supercomputer.
- **Limits:** complex management, network bottleneck.
- **Example:** a Hadoop or Spark cluster, or managed clusters on AWS EMR.
? 9 | 3 | End-Sem 2025: 9, End-Sem 2024: 6 | Explain reinforcement learning for dynamic load balancing and its advantages.
A reinforcement learning agent learns by trial and reward which server should take each request.
> Observe server state > Choose server > Request runs > Get reward > Update policy
| RL element | In load balancing
| Agent | The load balancer
| Environment | Servers, network, requests
| State | CPU, memory, queue length, response time
| Action | Send the request to server i, or migrate a task
| Reward | Negative response time, penalty for overload
**Q-learning update**
= Q(s, a) ← Q(s, a) + α [ r + γ max Q(s′, a′) − Q(s, a) ]
**Example:** servers have loads 80%, 30%, 60%. The agent sends a request to the second, response is fast, the reward is high, and that action gains value in similar states. With ε-greedy it sometimes tries others.
- For large state spaces a **Deep Q-Network** replaces the table.
- Several agents can balance separate regions.
**Advantages:** adapts to changing traffic, needs no model of the system, looks at long-term effect, handles unequal servers and improves with experience.
**Challenges:** training time, poor early decisions, reward design. Train in simulation first.
For 6 marks: idea, element table and advantages.
? 6 | 3 | End-Sem 2024: 6, End-Sem 2025: 6 | What are consensus algorithms? Explain any one.
**Definition:** consensus algorithms let nodes agree on one value or order of operations, even if some fail. They need **agreement, validity and termination**. Examples: Paxos, RAFT, ZAB, Viewstamped Replication.
**RAFT:** each node is a follower, candidate or leader.
- **Leader election:** a follower that hears no heartbeat becomes a candidate, starts a new term and asks for votes. A majority makes it leader.
- **Log replication:** the leader appends a client command and sends it to followers. When a majority has stored it, it is committed.
- **Safety:** a node votes only for a candidate whose log is at least as up to date as its own.
> Client > Leader appends > Followers store > Majority replies > Commit > Apply
**Fault tolerance:** 2f + 1 nodes tolerate f crashes; 5 nodes tolerate 2. **Used in:** etcd, Consul.
? 6 | 3 | End-Sem 2024: 6, End-Sem 2025: 6 | Explain one variant of Paxos and how it differs from the original.
**Original Paxos:** a proposer sends prepare(n), a majority promises, it sends accept(n, v), and a majority accepts. A client value normally needs three message delays once a leader is set.
**Fast Paxos (Lamport):** clients send values straight to the acceptors, which skips the leader in the normal case.
- The coordinator opens a fast round in advance.
- Clients send values to all acceptors; each accepts the first it sees.
- If a fast quorum accepts the same value, it is chosen.
- If values collide, the coordinator runs a classic round to recover.
| Point | Original Paxos | Fast Paxos
| Message delays | 3 | 2 without collision
| Path | Client → leader → acceptors | Client → acceptors
| Nodes for f faults | 2f + 1 | 3f + 1 in the usual setup
| Quorum | Majority | Larger fast quorum
| Collision | Leader orders values | Needs recovery round
**Use:** low-conflict workloads where latency matters.
? 6 | 3 | End-Sem 2024: 6 | Explain fault tolerance and recovery in distributed systems.
**Fault tolerance** is the ability to continue correctly when some parts fail.
**Faults:** transient, intermittent, permanent. **Failures:** crash, omission, timing, Byzantine.
**Techniques**
- **Redundancy:** replicate data and services.
- **Failure detection:** heartbeats and timeouts.
- **Failover:** a standby takes over.
- **Consensus:** the remaining nodes agree on state.
**Recovery**
- **Checkpointing:** save state regularly and roll back to it (backward recovery).
- **Message logging:** replay messages after the checkpoint.
- **Forward recovery:** move to a new correct state, for example by error correction.
> Detect > Isolate > Fail over > Restore checkpoint > Replay log > Rejoin
**Example:** when a DataNode stops sending heartbeats, HDFS makes new copies of its blocks elsewhere.
? 6 | 3 | End-Sem 2024: 6, End-Sem 2025: 6 | Explain genetic algorithms for task scheduling and their benefits.
Task scheduling assigns tasks to machines to reduce the finish time (makespan). It is NP-hard, so a GA searches for a near-optimal plan.
- **Chromosome:** position = task, value = machine. [2, 1, 3, 1] sends task 1 to machine 2, and so on.
- **Fitness:** 1 / makespan; may include cost and energy.
- **Selection:** tournament or roulette.
- **Crossover:** mix two schedules. **Mutation:** move one task to another machine.
- **Stop:** no improvement or generation limit.
> Random schedules > Fitness > Select > Crossover > Mutate > Best schedule
**Example:** tasks take 4, 2, 3, 3 units on two equal machines. [1, 1, 2, 2] gives loads 6 and 6, so the makespan is 6, the best possible.
**Benefits:** handles large search spaces and several objectives, runs in parallel, avoids many local optima. **Limit:** too slow for very short tasks.
? 6 | 3 | End-Sem 2024: 6, End-Sem 2025: 6 | Compare centralized and distributed load balancing.
| Point | Centralized | Distributed
| Decision | One balancer | Every node or many balancers
| View of load | Global and accurate | Local or partial
| Failure | Single point of failure | Survives node failure
| Scalability | Limited by the balancer | High
| Communication | All nodes report to one | Nodes exchange state
| Design | Simple | Complex
| Suitable for | Small and medium clusters | Large or wide-area systems
| Example | One Nginx or HAProxy | Work stealing, gossip-based balancing
**Conclusion:** use centralized for control and simplicity, distributed for scale and resilience. Many systems use a **hierarchical** mix, with local balancers under a global one.
? 6 | 3 | End-Sem 2025: 6 | Compare Weighted Round Robin and Least Connection load balancing.
**Weighted Round Robin (WRR):** requests go in turn, in proportion to fixed weights. With A = 3 and B = 1, the order is A, A, A, B.
**Least Connection:** each request goes to the server with the fewest active connections. With A = 8 and B = 5, B is chosen.
| Point | Weighted Round Robin | Least Connection
| Type | Static | Dynamic
| Uses | Preset weights | Live connection count
| Different server capacity | Handled by weights | Needs the weighted version
| Uneven request length | Poor | Good
| Changing load | Does not react | Reacts
| Overhead | Very low | Must track connections
**Conclusion:** WRR suits short, similar requests on servers of known capacity. Least Connection suits long or variable sessions such as databases and chat. **Weighted Least Connection** joins both: choose the lowest connections / weight.
? 6 | 3 | End-Sem 2025: 6 | Explain how load balancing and resource allocation are applied in cloud computing for varying workloads.
- **Load balancing** spreads requests over instances; **resource allocation** decides how much CPU, memory and storage each gets.
> Users > Load balancer > Auto-scaling group > Metrics > Scale out or in
**Implementation**
- Put stateless services behind a balancer with health checks.
- Collect CPU, latency and queue metrics.
- **Auto-scale:** add an instance if CPU stays above 70%, remove one below 30%.
- **Predictive scaling:** forecast demand from past data.
- Use containers with limits in Kubernetes.
| Workload | Strategy
| Steady | Reserved capacity, round robin
| Daily peaks | Scheduled scaling
| Sudden bursts | Auto-scaling, queue buffer, least connection
| Batch | Low-cost spot instances
**Example:** a shopping site doubles its instances for a festival sale and releases them after it.
? 9 | 4 | End-Sem 2024: 9, End-Sem 2025: 9 | What is Apache Spark and how does it work?
**Apache Spark** is an open-source engine for large-scale data processing that keeps intermediate data in memory. It can be far faster than Hadoop MapReduce for iterative work.
> Driver: SparkSession > Cluster manager > Executors on worker nodes > Tasks on partitions
**Components:** Spark Core, Spark SQL, Structured Streaming, MLlib and GraphX.
**Working**
- The driver turns the program into a **DAG** of operations.
- **Transformations** (map, filter, join) are lazy: nothing runs yet.
- An **action** (count, collect, save) starts execution.
- The DAG scheduler splits the job into **stages** at shuffles; each stage has one task per partition.
- The cluster manager (YARN, Kubernetes, standalone) gives resources.
- Executors run tasks, cache data and return results.
**RDD:** an immutable, partitioned collection. A lost partition is rebuilt from its **lineage**.
**Example, word count:**
= lines.flatMap(split).map(w → (w, 1)).reduceByKey(+).collect()
flatMap and map run in stage 1; reduceByKey shuffles data and runs in stage 2; collect is the action.
**Advantages:** speed, one engine for batch, SQL, streaming and ML, APIs in Python, Scala, Java and R.
**Limits:** high memory use; streaming is mostly micro-batch.
**In distributed ML:** caching the data set avoids reading it again in each training pass.
? 9 | 4 | End-Sem 2024: 9, End-Sem 2025: 8 | Explain systems and architectures for distributed machine learning.
These systems spread training over many machines when the data or model is too large for one.
**Parallelism**
- **Data parallel:** each worker trains the same model on its own data shard.
- **Model parallel:** layers or parts of the model are placed on different workers.
**Architectures**
- **Parameter server:** servers hold weights; workers pull weights and push gradients. Flexible, but servers can be a bottleneck.
- **All-Reduce (ring):** workers pass gradient parts around a ring; no central server, good bandwidth use.
- **Peer-to-peer:** nodes average with neighbours.
- **Federated:** a server combines updates from devices that keep their data.
> Data shards > Workers compute gradients > Aggregate > Update weights > Repeat
| Update style | Speed | Accuracy of gradient
| Synchronous | Waits for the slowest | Exact
| Asynchronous | No waiting | May be stale
**Systems**
- **Spark MLlib:** data-parallel learning on RDDs and DataFrames.
- **GraphLab:** graph-based, asynchronous computation.
- **TensorFlow:** dataflow graphs with distribution strategies.
- **Petuum:** parameter server with bounded staleness.
**Challenges:** communication cost, stragglers, faults and unequal hardware.
? 9 | 4 | End-Sem 2025: 9 | Explain Elastic Averaging SGD.
**EASGD** (Zhang, Choromanska and LeCun, 2015) is a data-parallel method in which each worker keeps its own weights and is linked to a shared centre by an elastic force.
**Need:** synchronous SGD waits for all workers and sends gradients every step. EASGD lets workers run several local steps and communicate rarely.
> Workers train locally > After τ steps contact centre > Worker pulled to centre > Centre pulled to worker > Continue
= Worker: xi ← xi − η · gi − α (xi − x̃)
= Centre: x̃ ← x̃ + α Σ (xi − x̃)
- xi is a worker's weight, x̃ the centre, η the learning rate, g the gradient, and α the elastic strength.
- **Large α:** workers stay close, less exploration. **Small α:** more exploration, slower agreement.
**Example:** x̃ = 1.0, one worker xi = 2.0, α = 0.1. The pull is 0.1 × (2 − 1) = 0.1, so the worker moves to 1.9 (before its gradient step) and the centre to 1.1.
- **Asynchronous version:** each worker contacts the centre on its own clock.
- **EAMSGD:** adds momentum.
| Point | Synchronous SGD | EASGD
| Weights | Same everywhere | Different per worker
| Communication | Every step | Every τ steps
| Exploration | Low | High
**Advantages:** less communication, tolerates slow workers, explores several optima. **Limits:** extra parameters α and τ; too large τ can make workers drift.
? 8 | 4 | End-Sem 2024: 8, End-Sem 2025: 8 | Write notes on federated learning, Hogwild and Elastic Averaging SGD.
**Federated learning:** devices train on local data and send only model updates.
> Server sends model > Devices train locally > Send updates > Server averages > Repeat
= w = Σ (nk / n) · wk (Federated Averaging)
- Benefits: privacy, less data transfer. Challenges: unequal data, unreliable devices, leakage from updates. Example: phone keyboard prediction.
**Hogwild:** several threads update one shared weight vector with no locks.
- Works well when gradients are sparse, so threads rarely touch the same weights.
- Removes waiting for locks and speeds up nearly in line with cores. Dense gradients cause conflicts. Example: sparse text classification.
**Elastic Averaging SGD:** each worker keeps its own weights and is pulled towards a centre variable.
= xi ← xi − η gi − α (xi − x̃); x̃ ← x̃ + α Σ (xi − x̃)
- Little communication and more exploration, but α and the period need tuning.
| Point | Federated | Hogwild | EASGD
| Where | Many devices | One multi-core machine | Cluster of workers
| Shared | Averaged model | Same memory | Centre variable
| Main aim | Privacy | No locking | Less communication
The 2025 paper asked for federated learning and EASGD only.
? 8 | 4 | End-Sem 2024: 8 | Explain how AI supports intelligent resource management and anomaly detection in distributed systems.
**Intelligent resource management**
- **Demand prediction:** time-series models forecast CPU and memory use, so capacity is ready early.
- **Scheduling:** reinforcement learning places tasks where they finish sooner.
- **Auto-scaling:** adds or removes nodes from predicted load.
- **Energy saving:** packs work on fewer servers in quiet hours.
**Anomaly detection and fault tolerance**
- Learn normal patterns from logs, metrics and traces.
- Methods: isolation forest, autoencoder (high reconstruction error), LSTM, clustering.
- Predict disk or node failure and move work before it happens.
> Metrics and logs > Features > AI model > Decision > Action > Feedback
**Example:** a model predicts an evening peak and adds servers. Later one node's latency rises unusually; it is flagged, drained and restarted without users noticing.
**Benefits:** better use of hardware, less downtime, lower cost, less manual work.
**Challenges:** false alarms, model drift, training cost and explaining decisions.
? 8 | 5 | End-Sem 2025: 8, End-Sem 2024: 6 | Explain big data processing frameworks, and choose and implement one for a data analysis problem.
| Framework | Model | Latency | Best for
| Hadoop MapReduce | Batch, disk | High | Very large offline jobs
| Spark | Batch and micro-batch, memory | Low | Iterative ML, SQL
| Storm | Event by event | Very low | Simple real-time alerts
| Samza | Stream, works with Kafka | Low | Stateful Kafka pipelines
| Flink | True streaming plus batch | Very low | Exactly-once, event time
**How to choose:** check data size, latency need, state and accuracy guarantee, team skill, cost and existing tools.
**Problem:** find trending topics from social media posts and keep daily reports.
**Choice:** Spark, because one engine handles near-real-time counts and daily batch.
> Posts > Kafka > Spark Structured Streaming > Clean and count per window > Store > Dashboard
- Ingest posts through Kafka.
- Clean the text and extract hashtags.
- Count per 10-minute window and rank the top ten.
- Save results in Parquet and run daily Spark SQL.
- Monitor delay, then tune partitions and memory.
If the alert were needed within milliseconds, Flink would be the better choice. For 6 marks, explain the frameworks only.
? 6 | 5 | End-Sem 2024: 6, End-Sem 2025: 6 | Differentiate between SIMD and MIMD.
| Point | SIMD | MIMD
| Meaning | Single instruction, multiple data | Multiple instruction, multiple data
| Control units | One | One per processor
| Execution | All do the same step together | Each runs its own program
| Synchronization | Automatic, lock-step | Explicit, by messages or locks
| Memory | Usually shared or local arrays | Shared or distributed
| Cost and complexity | Lower | Higher
| Flexibility | Regular data-parallel work | General work
| Example | GPU-style and vector units | Multi-core CPU, clusters
**Example:** SIMD adds 10 to all pixels of an image with one instruction. In MIMD one core serves web requests while another sorts data.
? 6 | 5 | End-Sem 2024: 6 | Compare SISD and MISD.
| Point | SISD | MISD
| Meaning | Single instruction, single data | Multiple instruction, single data
| Control units | One | Many
| Processing units | One | Many
| Data stream | One | One, shared by all units
| Parallelism | None | Different operations on the same data
| Use | Common in older computers | Very rare
| Example | Classic single-core von Neumann machine | Redundant flight-control checks; systolic arrays are sometimes placed here
**SISD:** control unit → one processor → memory. Instructions run in order.
**MISD:** the same data goes to several processors, each running a different instruction, which helps to verify results in critical systems.
**Example:** in SISD one core computes a + b. In MISD three algorithms check the same sensor reading and vote.
? 9 | 5 | End-Sem 2025: 9, End-Sem 2024: 6 | Explain types of scalable data ingestion and how each is used in processing workflows.
**Data ingestion** moves data from sources into storage or processing systems. It is scalable if it keeps up as volume grows.
> Sources > Collect > Validate > Transform > Route > Lake, warehouse or stream engine
**Types**
- **Batch:** data is collected and loaded at intervals. Simple and cheap, but delayed. Workflow: nightly sales files loaded with Sqoop or Spark for reports.
- **Real-time (streaming):** each event is loaded as it occurs. Workflow: card payments through Kafka to a fraud model.
- **Micro-batch:** small groups every few seconds. Workflow: Spark Streaming for live dashboards.
- **Lambda (hybrid):** a batch layer for accuracy plus a speed layer for recent data. Workflow: recommendation engines.
- **Change data capture:** reads only changed database rows from the log. Workflow: keep a warehouse in step with an order database.
| Type | Latency | Cost | Example tool
| Batch | Hours | Low | Sqoop
| Micro-batch | Seconds | Medium | Spark
| Streaming | Milliseconds | High | Kafka, Flink
**Scaling methods:** partition topics, add consumers, compress, apply back-pressure, and use idempotent writes to avoid duplicates.
**Challenges:** changing schema, duplicate or late data, security and bursts.
**Benefits:** fresh data, one flow for many sources and less manual work.
? 6 | 5 | End-Sem 2024: 6 | Explain how AI and data science apply to large-scale data processing and analytics.
- **Data preparation:** ML finds errors, fills gaps and removes duplicates.
- **Distributed training:** Spark MLlib or TensorFlow trains on data shards.
- **Predictive analytics:** demand, churn and failure forecasts.
- **Unstructured data:** NLP and vision read text, audio and images.
- **Real-time decisions:** models score events in the stream.
- **System tuning:** AI predicts load and chooses resources.
> Ingest > Clean > Features > Train on cluster > Deploy > Monitor
**Example:** an e-commerce site processes billions of clicks in Spark, trains a recommender, and updates suggestions as the user browses.
**Challenges:** data quality, privacy, cost and model drift.
? 6 | 5 | End-Sem 2024: 6, End-Sem 2025: 6 | Discuss types of real-time analytics in distributed systems.
Real-time analytics gives results soon enough to act on them.
**By trigger**
- **On-demand:** waits for a query, then answers with current data. Example: a manager opens today's sales.
- **Continuous (streaming):** updates and alerts by itself as events arrive. Example: fraud alert.
**By purpose**
- **Descriptive:** what is happening now, as in live dashboards.
- **Diagnostic:** why it is happening, by linking events.
- **Predictive:** what will happen next, by scoring a model.
- **Prescriptive:** what to do, such as rerouting a delivery.
> Events > Kafka > Stream engine > Low-latency store > Dashboard or action
**Needs:** low latency, windowing, handling of late events and fault tolerance. **Tools:** Flink, Spark, Druid.
? 9 | 6 | End-Sem 2024: 9, End-Sem 2025: 6 | Explain anomaly-based and behaviour-based AI intrusion detection and threat mitigation.
An AI-based intrusion detection system learns from data to find attacks, including new ones that signature systems miss.
**Anomaly-based detection:** learns a baseline of normal traffic or system data and flags large deviations.
- Methods: isolation forest, one-class SVM, autoencoder, clustering.
- Example: a server that sends 1 GB a day suddenly sends 50 GB.
**Behaviour-based detection:** learns how each user, device or program acts over time and flags unusual sequences of actions.
- Methods: LSTM, Markov models, UEBA risk scores.
- Example: an employee logs in at 3 a.m. from a new country and downloads payroll files.
> Collect logs > Extract features > Build baseline > Compare live activity > Risk score > Mitigate > Update model
| Point | Anomaly-based | Behaviour-based
| Focus | Unusual data points | Pattern of actions
| Baseline | System or network | Each user or entity
| Good at | Floods, scans, unknown attacks | Insider threat, stolen accounts
| Weakness | More false alarms | Needs long history
**Mitigation:** block the address, end the session, isolate the machine, ask for a second factor, limit rate and alert the security team.
**Advantages:** finds zero-day attacks, adapts, works at scale. **Challenges:** false positives, changing normal behaviour, attackers who poison training data, privacy.
? 9 | 6 | End-Sem 2024: 9 | List security challenges in distributed systems and elaborate on any three.
**List:** insecure communication, authentication and access control, data privacy, insider threats, denial of service, malware, weak key management, trust between nodes, and consistent policy across many sites.
**1. Insecure communication**
- Data crosses networks that others control, so it can be read, changed or replayed.
- Solution: TLS, certificates through PKI, message authentication codes, VPN.
- Example: a man-in-the-middle attack on a payment request.
**2. Authentication and access control**
- Many nodes and services must prove identity to each other; one stolen token can open many systems.
- Solution: multi-factor login, OAuth or Kerberos, role-based access, least privilege, zero trust.
- Example: an exposed cloud key gives access to storage.
**3. Insider threats**
- Employees or partners already have access, so firewalls do not stop them. They may act by intent or mistake.
- Solution: separation of duties, audit logs, behaviour analytics, quick removal of old accounts.
- Example: a leaving employee copies customer records.
> Prevent > Detect > Respond > Recover
**Effect if ignored:** data loss, downtime, legal penalty and loss of trust. Defence in depth, with several layers, is the usual answer.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Explain how Secure Multi-Party Computation protects confidentiality, including in collaborative machine learning.
**SMPC** lets several parties compute a joint function of their private inputs so that each learns only the result.
**Techniques:** secret sharing, garbled circuits, oblivious transfer and homomorphic encryption.
**Example, sum of salaries without revealing them:** A = 5, B = 7, C = 9.
| Owner | Share to P1 | Share to P2 | Share to P3
| A = 5 | 2 | 1 | 2
| B = 7 | 3 | 3 | 1
| C = 9 | 4 | 2 | 3
| Sum | 9 | 6 | 6
Total = 9 + 6 + 6 = 21. No party sees another's salary. Real systems use random shares modulo a large number.
> Split input into shares > Send to parties > Compute on shares > Combine > Only result revealed
**In collaborative ML**
- Hospitals secret-share gradients; only the summed update is revealed (secure aggregation).
- Prediction can run without exposing the model or the patient's data.
**Protection:** no trusted third party, inputs stay hidden even from up to a set number of colluding parties, and legal data-sharing limits are easier to meet.
**Limits:** heavy communication and computation; the output itself can leak information, so it is often combined with differential privacy.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Write a note on threat hunting and visualization and their use in cybersecurity.
**Threat hunting** is an active, human-led search for attackers who have passed automatic defences.
> Hypothesis > Collect data > Investigate > Find pattern > Respond > Improve detection
- **Hypothesis-driven:** based on known attacker techniques, such as MITRE ATT&CK.
- **Indicator-driven:** searches for known bad addresses or file hashes.
- **Analytics-driven:** ML and UEBA point to unusual activity.
- **Tools:** SIEM (Splunk, Elastic), endpoint detection (EDR), threat intelligence feeds.
**Threat visualization** turns large logs into pictures that show patterns quickly.
| View | Shows
| Network graph | Links between machines, lateral movement
| Heat map | Login activity by hour
| Timeline | Order of attack steps
| Geo map | Source of connections
**Example:** a hunter suspects stolen accounts. A graph shows one user reaching 40 servers in an hour; the account is disabled and a new detection rule is added.
**Benefits:** shorter attacker stay, better rules, faster decisions. **Challenges:** skilled staff, huge data and noise.
? 8 | 6 | End-Sem 2025: 8, End-Sem 2025: 6 | Explain AI-based intrusion detection and threat mitigation techniques and how they improve network security.
- **Anomaly detection:** flags deviation from normal traffic, using autoencoders or isolation forest.
- **Behaviour-based detection:** follows sequences of actions by programs and users.
- **Threat intelligence and analysis:** NLP reads reports and feeds and links indicators to local logs.
- **Real-time response:** automatically blocks addresses, isolates hosts or resets sessions.
- **Adaptive security:** changes rules and models as risk changes.
- **UEBA:** gives each user and device a risk score.
- **Threat hunting and visualization:** helps analysts find hidden attacks.
> Monitor > Detect > Analyse > Respond > Learn
**How security improves:** catches unknown attacks, checks millions of events, reduces response from hours to seconds, ranks alerts and learns from each incident.
**Example:** a login flood is detected, the sources are rate-limited and affected accounts need a second factor.
**Limits:** false positives, need for good data, adversarial attacks. Keep humans in the loop.
This question appeared twice in the 2025 paper. For 6 marks, summarize the seven techniques.
? 6 | 3 |  | Explain ZAB (ZooKeeper Atomic Broadcast) in detail.
**ZAB** is the protocol that keeps all Apache ZooKeeper servers in the same state. One **leader** orders every write; **followers** copy it in that order.
**Transaction ID (zxid):** 64 bits = epoch (leader's term) + counter. A newer leader has a higher epoch, so old messages are rejected.
**Phases**
> Leader election > Discovery > Synchronization > Broadcast
- **Discovery:** the new leader learns the latest epoch and history from a majority.
- **Synchronization:** followers are brought up to date.
- **Broadcast:** leader sends PROPOSE, followers log it and ACK, and after a majority the leader sends COMMIT.
**Guarantees:** committed messages are never lost, and all servers apply them in the same order.
**Failure:** if the leader dies, a new one is elected; with 5 servers, 2 may fail.
**Uses:** configuration, naming, locks and leader election.
? 6 | 3 |  | Define consensus; explain its challenges and importance in distributed computing.
**Consensus** means that all correct nodes agree on one value, although messages may be late and nodes may fail.
**Properties:** agreement (same value), validity (value was proposed), termination (a decision is reached).
**Challenges**
- **Node crashes** and Byzantine (lying) nodes.
- **Network delay:** a slow node looks like a dead one. The FLP result shows that no deterministic algorithm can guarantee termination in a fully asynchronous system with even one crash.
- **Partitions:** may create two leaders (split brain).
- **Cost:** many messages; needs a majority alive.
**Importance**
- Keeps replicas identical.
- Elects one leader, gives safe locks.
- Commits transactions in databases.
- Orders blocks in a blockchain.
**Example:** five bank servers must agree on the order of two withdrawals; a majority of three decides, so all show the same balance.
? 6 | 3 |  | Describe the principles of dynamic load balancing, with benefits and challenges.
**Dynamic load balancing** assigns work from the present state of the servers, not from fixed rules.
> Measure load > Share information > Decide > Transfer task > Measure again
**Policies**
- **Information:** which data to collect (CPU, queue, response time) and how often.
- **Transfer:** when is a node overloaded, such as above 80%?
- **Selection:** which task to move.
- **Location:** where to send it.
**Start of transfer:** sender-initiated (a busy node pushes), receiver-initiated (an idle node pulls, or "steals"), or both.
**Benefits:** adapts to bursts, uses unequal servers well, avoids hot spots, works around failed nodes.
**Challenges:** monitoring overhead, old load data, tasks moving back and forth (thrashing), cost of moving state.
**Examples:** least connection, least response time, work stealing.
? 6 | 3 |  | Compare Paxos and Raft, with use cases.
| Point | Paxos | Raft
| Aim | Prove correct agreement | Same safety, easy to understand
| Roles | Proposer, acceptor, learner | Leader, follower, candidate
| Leader | Optional; Multi-Paxos uses one | Always one strong leader
| Steps | Prepare, accept | Election, log replication
| Log | Entries may be agreed out of order | Entries always in order
| Leader choice | Any node; it then learns missing values | Only a node with an up-to-date log
| Building it | Hard, many details left open | Clear full design
| Fault tolerance | f of 2f + 1 | f of 2f + 1
**Use cases of Paxos:** Google Chubby and Spanner.
**Use cases of Raft:** etcd (used by Kubernetes), Consul, CockroachDB.
**Similarity:** both need a majority and are safe when messages are delayed or lost.
**Choice:** Raft for most new systems; Paxos variants where special performance is needed.
? 6 | 3 |  | Explain predictive load balancing with advantages and challenges.
**Predictive load balancing** forecasts the coming load and moves or adds capacity before servers are overloaded.
> History + live metrics > Forecast model > Expected load > Scale or route early > Compare and retrain
- **Data:** requests per minute, CPU, time, holidays.
- **Models:** moving average, ARIMA, regression, LSTM.
- **Actions:** start servers, change weights, move tasks.
**Example:** a ticket site sees that traffic triples at 10 a.m. It adds servers at 9:50, so users notice no delay. A reactive system would add them only after the slowdown.
**Advantages:** lower response time, no cold-start delay, better use of money and energy, smooth handling of regular peaks.
**Challenges:** wrong forecasts waste resources, sudden events cannot be predicted, needs good history, model drift, extra computation.
**Good practice:** combine it with a reactive rule as a safety net.
? 9 | 4 |  | Explain gradient descent with its types and its challenges in distributed computing.
**Gradient descent** finds model weights that reduce the loss by stepping against the gradient.
= w ← w − η · ∇L(w)
η is the learning rate. Think of walking downhill in fog: feel the slope, take a step, repeat.
**Types by data used**
| Type | Data per step | Speed of step | Path
| Batch | All rows | Slow | Smooth
| Stochastic (SGD) | One row | Very fast | Noisy
| Mini-batch | 32 to 512 rows | Fast on GPU | Fairly smooth
**Example:** L = (w − 3)², w = 0, η = 0.1. Gradient = 2(0 − 3) = −6, so w = 0.6. The next step gives w = 1.08, moving towards 3.
**Distributed gradient descent**
> Split data > Each worker finds gradient > Aggregate average > Update w > Send w back
= w ← w − η · (1/K) Σ gk, for K workers
- **Synchronous:** waits for all workers; exact but slow.
- **Asynchronous:** each worker updates when ready; fast but uses old weights.
- **Local SGD:** several local steps, then average.
**Challenges in distributed computing**
| Challenge | Remedy
| Communication cost of large gradients | Compression, quantization, less frequent sync
| Stragglers (slow workers) | Backup workers, asynchronous update
| Stale gradients | Limit on staleness, smaller η
| Unequal data on nodes | Shuffle data, FedAvg variants
| Node failure | Checkpoints
| Very large batch hurts accuracy | Scale and warm up the learning rate
| Server bottleneck | Ring All-Reduce
**General challenges:** choice of η, local minima, saddle points.
**Conclusion:** mini-batch with synchronous All-Reduce is the usual choice on a GPU cluster.
? 8 | 4 |  | Explain data parallelism and model parallelism, with benefits and limitations.
**Data parallelism:** every worker holds a full copy of the model and trains on its own part of the data.
> Shard data > Same model on each GPU > Gradients > All-Reduce > Same update everywhere
**Model parallelism:** one model is split over workers, which all work on the same data.
> Input > GPU 1: layers 1 to 4 > GPU 2: layers 5 to 8 > Output
| Point | Data parallelism | Model parallelism
| What is split | Data | Model
| Use when | Data is large | Model does not fit one GPU
| Communication | Gradients each step | Activations between parts
| Building it | Easy | Hard to divide evenly
| Scaling | Good | Limited by dependence of parts
**Data parallelism, benefits:** simple, near-linear speed-up, supported by all frameworks. **Limits:** the model must fit each GPU, large gradient traffic, stragglers.
**Model parallelism, benefits:** allows very large models. **Limits:** later parts wait for earlier ones, so GPUs stay idle, and unequal parts slow all.
**Pipeline parallelism** reduces idle time by sending small batches one after another.
**Example:** 1,000,000 images on 4 GPUs: each GPU trains on 250,000 per epoch (data parallel). A language model too large for one GPU is divided by layers (model parallel). Large systems use both together.
? 8 | 4 |  | Write notes on Spark, GraphLab, TensorFlow and Petuum.
**Spark:** general engine that keeps data in memory as RDDs and DataFrames. The driver plans a DAG and executors run tasks. **MLlib** offers regression, trees and clustering. Good for data-parallel learning on large tables; less suited to deep learning.
**GraphLab:** framework for learning on graphs. Data sits on vertices and edges; an update function runs on a vertex and its neighbours, often **asynchronously**. Good for PageRank, recommendation and belief propagation. PowerGraph extended it by dividing high-degree vertices.
**TensorFlow:** Google's library in which a computation is a dataflow graph: nodes are operations, edges carry tensors. It finds gradients automatically, runs on CPU, GPU and TPU, and trains on many machines through tf.distribute strategies. Good for deep learning.
**Petuum (Parallel ML System):** built for large ML. A **parameter server** (Bösen) shares weights with **bounded staleness**: a fast worker may be only a few steps ahead of the slowest. A **scheduler** (Strads) updates important or independent parameters first.
| System | Parallel style | Best for
| Spark | Data parallel, synchronous | Large tables, pipelines
| GraphLab | Graph parallel, asynchronous | Linked data
| TensorFlow | Data and model parallel | Deep networks
| Petuum | Parameter server, bounded staleness | Big models with many parameters
**Example:** use Spark to clean click logs, then TensorFlow to train the recommender.
? 6 | 5 |  | Explain SISD, SIMD, MISD and MIMD, and compare them.
**Flynn's taxonomy** groups computers by the number of instruction and data streams.
| Class | Instructions | Data | Control units | Example
| SISD | 1 | 1 | 1 | Classic single-core CPU
| SIMD | 1 | Many | 1 | Vector units, GPU-style work
| MISD | Many | 1 | Many | Redundant flight control (rare)
| MIMD | Many | Many | Many | Multi-core CPU, clusters
- **SISD:** one instruction on one item at a time; simple but slow.
- **SIMD:** one instruction on many items together, such as brightening all pixels. Efficient, but only for regular work.
- **MISD:** several operations on the same data, used to cross-check results.
- **MIMD:** each processor runs its own program on its own data; most flexible, but needs synchronization.
**Related:** SPMD runs one program on many processors with different data; MPP uses hundreds of nodes, each with its own memory.
Draw one box diagram per class: control unit, processors, memory.
? 6 | 5 |  | Describe the working of Apache Storm and Apache Samza.
**Apache Storm** processes streams one event at a time with very low delay.
> Spout: reads source > Bolt: filter > Bolt: count > Output
- A program is a **topology**, a graph of spouts and bolts that runs until stopped.
- **Nimbus** (master) assigns work, **Supervisors** run workers, **ZooKeeper** coordinates.
- Each tuple is acknowledged; failed tuples are replayed (at least once).
**Apache Samza** processes streams usually read from Kafka and runs on YARN or standalone.
> Kafka topic partitions > Samza tasks + local state > Kafka output topic
- One **task** handles one partition.
- State is kept locally in RocksDB and backed up to a Kafka changelog, so it can be restored.
| Point | Storm | Samza
| Unit | Tuple | Message
| State | Added through Trident | Built in, local
| Best for | Simple, instant alerts | Stateful Kafka jobs
**Examples:** Storm for live trending words; Samza for counting each user's activity.
? 6 | 5 |  | Describe the architecture and working of Apache Spark and Apache Hive.
**Spark:** in-memory processing engine.
> Driver > Cluster manager > Executors > Tasks on partitions
- The driver builds a DAG; transformations are lazy, and an action starts the job.
- Stages are split at shuffles; executors run tasks and cache data.
**Hive:** data warehouse on Hadoop that lets users write SQL-like **HiveQL**.
> Query > Driver > Compiler + Metastore > Optimizer > Execution engine > HDFS
- **Metastore** holds table names, columns and locations.
- The compiler turns the query into MapReduce, Tez or Spark jobs.
- Tables can use partitions and buckets for speed.
| Point | Spark | Hive
| Type | Processing engine | SQL warehouse layer
| Language | Python, Scala, Java, SQL | HiveQL
| Speed | Fast, in memory | Slower, mainly batch
| Use | ML, streaming, ETL | Reports on large history
**Together:** Spark SQL can read Hive tables through the metastore.
? 8 | 6 |  | Discuss the roles of AMQP, VPN, PKI and TLS/SSL in secure communication.
**TLS/SSL** protects data between two programs. TLS is the modern form; SSL is outdated.
> Hello > Server certificate > Check > Agree on session key > Encrypted data
- Gives **confidentiality** (encryption), **integrity** (tamper check) and **authentication** (certificate).
- Uses slow public-key methods to agree on a key, then fast symmetric encryption such as AES.
**PKI** (Public Key Infrastructure) manages keys and certificates so that you know whose public key it is.
- **Certificate authority** signs certificates, **registration authority** checks identity, and a revocation list cancels bad ones.
**VPN** makes an encrypted tunnel over a public network and hides internal addresses.
- Types: remote access (employee to office) and site-to-site (branch to branch). Protocols: IPsec, OpenVPN, WireGuard.
**AMQP** (Advanced Message Queuing Protocol) is an open standard for reliable messages between applications.
> Producer > Exchange > Queue > Consumer
- Gives acknowledgements, routing and durable queues. Its own job is delivery; security comes from **TLS** for encryption and **SASL** for login.
| Tool | Role | Layer
| TLS | Protects one connection | Above transport
| PKI | Proves identity | Trust service
| VPN | Protects all traffic between networks | Network, mostly
| AMQP | Reliable messaging | Application
**Together:** an employee joins by VPN; the order service sends an AMQP message over TLS; both sides check certificates issued through PKI.
? 8 | 6 |  | Discuss primary security challenges and the challenge of ensuring consistency and data integrity.
**Primary security challenges**
- Data crosses open networks: listening and tampering.
- Many nodes must prove who they are.
- Insiders already have access.
- Denial of service can stop key nodes.
- Keys must be stored and renewed safely.
**Data integrity** means data is correct and unchanged. **Consistency** means all copies agree.
| Challenge | Why it occurs | Solution
| Concurrent updates | Two users write together | Locks, version numbers
| Replica lag | Copies updated later | Quorum, consensus
| Network partition | Groups cannot talk | Majority rule; CAP trade-off
| Partial failure | Only some nodes commit | Two-phase commit, saga
| Message loss or repeat | Unreliable network | Acknowledgement, idempotent operations
| Silent corruption | Disk or memory fault | Checksums, scrubbing
| Tampering | Attacker changes data | Hash, MAC, digital signature
| No global clock | Order is unclear | Logical or vector clocks
**CAP theorem:** during a partition, a system must give up either consistency or availability.
**Example:** a ₹500 transfer debits node A, but node B fails before the credit. Two-phase commit makes both succeed or both cancel; a signature shows that the amount was not changed on the way.
**Good practice:** encrypt, authenticate every node, use audit logs, and choose strong consistency for money and eventual consistency for likes.
`;
