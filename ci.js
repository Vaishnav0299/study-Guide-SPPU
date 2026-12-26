(window.NOTES=window.NOTES||{}).ci=String.raw`
@ 1
Computational Intelligence (CI) builds systems that learn, adapt and cope with uncertainty, using methods inspired by nature: brains, evolution, swarms and immune systems. It fits problems where an exact mathematical model is missing or too costly.
**Paradigms.** Neural networks learn from data. Fuzzy systems reason with vague words such as "warm". Evolutionary computing searches by survival of the fittest. Swarm intelligence solves problems through many simple agents. Artificial immune systems detect what is abnormal.
**AI versus CI.** Classical AI is mostly top-down: experts write symbols and rules. CI is bottom-up: behaviour emerges from data and adaptation.
**Synergy.** One method covers another's weakness. A neural network learns but cannot explain itself; a fuzzy system explains itself but cannot learn; a neuro-fuzzy system does both.
@ 2
**Fuzzy set.** In a crisp set an item is in or out. In a fuzzy set it belongs to a degree between 0 and 1. At 28 °C a room may be 0.6 "warm" and 0.3 "hot" at once.
**Membership function.** The curve that gives this degree: triangular, trapezoidal, Gaussian, bell or sigmoid.
**Hedges.** Words that change a fuzzy set: "very" squares the membership, "somewhat" takes its square root.
**Inference.** Fuzzify the inputs, fire the IF-THEN rules, combine their outputs, then defuzzify to one crisp number.
> Crisp input > Fuzzification > Rule evaluation > Aggregation > Defuzzification > Crisp output
**Fuzziness versus probability.** Probability asks whether an event will happen. Fuzziness asks how far something that is already known fits a description.
@ 3
Evolutionary computing keeps a population of candidate solutions and improves it over generations. Fitter solutions reproduce more, while crossover and mutation create new ones.
> Initialize > Evaluate fitness > Select parents > Crossover > Mutate > Replace > Stop?
**Four families.** Genetic algorithms (strings, crossover-led), evolution strategies (real vectors, self-adapting mutation), evolutionary programming (mutation only), genetic programming (evolves program trees).
**Constraint handling.** Penalize, repair or reject solutions that break the rules.
**Multi-objective.** With conflicting goals there is no single best, only a Pareto front of trade-offs.
**Ant colony optimization.** Ants leave pheromone on good paths; it evaporates on poor ones, so the colony converges on short routes.
@ 4
**Terms.** A gene is one parameter, an allele is its value, a chromosome is a full string of genes, an individual is one candidate solution, and a population is the set of them. The genotype is the coded form; the phenotype is the decoded solution.
**Representation.** Binary strings suit discrete choices. Floating-point vectors suit continuous parameters.
**Balance.** Selection exploits good solutions; mutation and crossover explore new ones. Too much selection pressure causes premature convergence.
**Variants.** The canonical GA uses fixed-length binary strings. A messy GA uses variable-length strings that store each gene's position with its value.
@ 5
**Word embedding.** Models need numbers, so words become vectors. Bag of Words counts them, TF-IDF weights the counts by rarity, and Word2Vec and GloVe learn dense vectors in which similar words lie close together.
**Seq2Seq.** An encoder reads the source sentence, a decoder writes the target one, and attention lets the decoder look back at the relevant source words.
**BERT.** A Transformer encoder pre-trained to fill in masked words using context from both sides, then fine-tuned for a task.
**Metrics.** BLEU counts matching word sequences. BERTScore compares meaning through contextual embeddings.
**Neural style transfer.** Generates an image with the content of one picture and the style of another.
@ 6
**Natural immune system.** The innate part reacts fast and generally. The adaptive part (B and T cells) learns specific antigens and remembers them.
**AIS idea.** Treat the problem or anomaly as the antigen and candidate solutions or detectors as antibodies. Affinity measures how well they match.
**Four models.** Clonal selection copies and mutates the best matches. Network theory lets antibodies stimulate and suppress each other. Danger theory reacts to damage signals, not to foreignness. The dendritic cell model fuses several signals to decide whether the context is safe or dangerous.
? 8 | 1 | In-Sem 2025: 8, In-Sem 2024: 5 | Describe applications of Computational Intelligence in different fields, with examples.
CI is applied where data is noisy, a model is hard to write, or the search space is too large.
- **Healthcare:** neural networks classify scans; fuzzy systems grade disease risk from vague symptoms.
- **Control and robotics:** fuzzy controllers run washing machines, air conditioners and train braking; evolutionary methods tune robot gaits.
- **Finance:** credit scoring, fraud detection and time-series forecasting with neural networks.
- **Transport and logistics:** ant colony and genetic algorithms plan vehicle routes and signal timing.
- **Cybersecurity:** artificial immune systems flag abnormal network traffic.
- **Engineering design:** genetic algorithms optimize shapes, antennas and schedules.
- **Language and vision:** translation, chatbots, face and object recognition.
- **Environment:** intelligent waste classification sorts waste images using neural networks.
**Conclusion:** the common benefit is adaptation, tolerance to imprecision and near-optimal answers in reasonable time.
For 5 marks, write five fields with one example each.
? 8 | 1 | In-Sem 2025: 8, In-Sem 2024: 6 | Explain the approaches or paradigms of CI: fuzzy logic, neural networks, evolutionary computing and swarm intelligence.
- **Fuzzy logic:** represents vague knowledge with membership degrees from 0 to 1 and IF-THEN rules. It contributes human-like, explainable reasoning. Example: AC speed control.
- **Neural networks:** layers of weighted neurons learn input-output mappings from data by adjusting weights, usually by backpropagation. They contribute learning and generalization. Example: image recognition.
- **Evolutionary computing:** a population evolves by selection, crossover and mutation. It contributes global optimization without gradients. Example: timetable design.
- **Swarm intelligence:** simple agents interact locally and by shared signals; global order emerges. It contributes decentralized, robust search. Example: ant colony optimization for routing.
| Paradigm | Inspired by | Main strength
| Fuzzy logic | Human reasoning | Handles vagueness
| Neural networks | Brain | Learns from data
| Evolutionary | Natural evolution | Global search
| Swarm | Ants, birds | Decentralized search
A fifth paradigm, artificial immune systems, adds anomaly detection and memory. For 6 marks, describe any three.
? 7 | 1 | In-Sem 2025: 7, In-Sem 2024: 4 | Define Computational Intelligence and differentiate between AI and CI.
**Definition:** CI is the study of adaptive mechanisms, mostly nature-inspired, that enable intelligent behaviour in complex, uncertain and changing environments.
| Point | Artificial Intelligence | Computational Intelligence
| Approach | Top-down, knowledge given | Bottom-up, knowledge learned
| Representation | Symbols, logic, rules | Numbers, weights, memberships
| Computing style | Mainly hard computing | Soft computing
| Uncertainty | Handled less naturally | Tolerates noise and imprecision
| Adaptation | Rules updated by experts | Adapts from data or fitness
| Result | Exact, rule-based | Approximate, near-optimal
| Example | Expert system, chess search | Neural network, GA, fuzzy control
CI is often treated as a branch of the wider field of AI. For 4 marks, write four rows of the table.
? 7 | 1 | In-Sem 2025: 7 | Explain how different methodologies combine synergistically in CI.
Synergy means joining two techniques so that each covers the other's weakness.
- **Neuro-fuzzy:** the network tunes membership functions and rules; the fuzzy part keeps the result readable. Example: ANFIS.
- **Neuro-genetic:** a GA evolves network weights, structure or learning rate, so training is less likely to stick in a local minimum.
- **Fuzzy-genetic:** a GA searches for the best rule base; or fuzzy rules adjust the GA's mutation and crossover rates while it runs.
- **Neuro-fuzzy-genetic:** all three together, for example in adaptive control.
- **Swarm-neural:** particle swarm or ant colony methods train networks or pick features.
> Fuzzy: explains > Neural: learns > Evolutionary: optimizes > Hybrid: does all three
**Benefits:** better accuracy, faster convergence, robustness and interpretability. **Cost:** more parameters and computation.
? 6 | 3 | End-Sem 2024: 6, In-Sem 2024: 5 | What is swarm intelligence? Give an example and compare it with traditional optimization.
**Definition:** swarm intelligence is the collective behaviour of decentralized, self-organized agents that follow simple local rules, with no central controller.
**Principles:** positive feedback, negative feedback, randomness and many interactions.
**Example:** ants lay pheromone while finding food. Short paths are completed sooner, gain more pheromone and attract more ants.
| Point | Swarm intelligence | Traditional optimization
| Search | Many agents in parallel | Usually one point
| Gradient | Not needed | Often needed
| Local optima | Better chance of escape | Easily trapped
| Nature | Stochastic | Mostly deterministic
| Optimality | Near-optimal, not guaranteed | Can be guaranteed for convex problems
? 4 | 1 | In-Sem 2024: 4 | List and explain the challenges in Computational Intelligence.
- **Explainability:** neural and hybrid models act as black boxes.
- **Parameter tuning:** learning rate, population size and rules need careful choice.
- **Computation:** training and large populations are costly.
- **Data:** good results need enough clean, unbiased data.
- **No guarantee:** stochastic methods may give only near-optimal answers.
? 8 | 2 | In-Sem 2025: 8, In-Sem 2024: 6 | Write short notes on linguistic variables and hedges, and on fuzzy rules.
**Linguistic variable:** a variable whose values are words. Temperature can take the terms {cold, warm, hot}, each a fuzzy set over the range 0 to 50 °C.
**Hedges** modify a term's membership μ:
| Hedge | Operation | If μ(hot) = 0.64
| very | μ² | 0.41
| extremely | μ³ | 0.26
| somewhat (more or less) | √μ | 0.80
| not | 1 − μ | 0.36
**Fuzzy rules:** conditional statements of the form IF antecedent THEN consequent. Example: IF temperature is hot AND humidity is high THEN fan speed is fast.
- AND uses the minimum, OR uses the maximum, NOT uses 1 − μ.
- With μ(hot) = 0.7 and μ(high) = 0.4, the rule fires at min(0.7, 0.4) = 0.4.
- **Mamdani** rules have a fuzzy consequent; **Sugeno** rules have a function or constant.
- Several rules may fire together; their outputs are combined.
? 8 | 2 | In-Sem 2025: 8, In-Sem 2024: 4 | Write short notes on membership function, fuzzification, defuzzification, and fuzziness versus probability.
**Membership function:** maps each element x to a degree μ(x) in [0, 1]. Common shapes are triangular, trapezoidal and Gaussian.
**Fuzzification:** converts a crisp input into membership degrees. Example: 28 °C becomes warm 0.6, hot 0.3.
**Defuzzification:** converts the combined fuzzy output into one crisp value, for example by the centroid.
= z* = Σ μ(z)·z / Σ μ(z)
Example: with μ = 0.2, 0.6, 0.6, 0.2 at speeds 20, 40, 60, 80, z* = 80 / 1.6 = 50.
| Fuzzification | Defuzzification
| Crisp to fuzzy | Fuzzy to crisp
| First stage of the controller | Last stage
| Uses membership functions | Uses centroid, bisector, mean of maximum
| Loses little information | Compresses many values into one
**Fuzziness versus probability:** fuzziness measures the degree to which something fits a vague class; probability measures the chance that an event occurs. "The glass is 0.7 full" is fuzzy; "there is a 0.7 chance that it will rain" is probability. Probabilities of all outcomes sum to 1; memberships need not.
The 4-mark version asks only for fuzzification versus defuzzification: use the table.
? 7 | 2 | In-Sem 2025: 7 | Define a fuzzy set and explain fuzzy set operations in detail.
**Definition:** a fuzzy set A on universe X is a set of ordered pairs in which each element has a membership degree.
= A = { (x, μA(x)) | x ∈ X, 0 ≤ μA(x) ≤ 1 }
Take A = {0.2/x1, 0.7/x2, 1.0/x3} and B = {0.5/x1, 0.3/x2, 0.8/x3}.
| Operation | Rule | Result (x1, x2, x3)
| Union | max(μA, μB) | 0.5, 0.7, 1.0
| Intersection | min(μA, μB) | 0.2, 0.3, 0.8
| Complement of A | 1 − μA | 0.8, 0.3, 0
| Difference A − B | min(μA, 1 − μB) | 0.2, 0.7, 0.2
| Algebraic product | μA · μB | 0.10, 0.21, 0.80
**Containment:** A ⊆ B if μA(x) ≤ μB(x) for every x. **Equality:** the memberships are equal for every x.
**Laws:** commutative, associative, distributive and De Morgan's laws hold. The laws of excluded middle and contradiction do not: A ∪ A′ need not equal X.
? 7 | 2 | In-Sem 2025: 7, In-Sem 2024: 6 | Define fuzzy logic controllers; explain their components and types.
**Definition:** an FLC is a control system that maps sensor inputs to actions using fuzzy sets and expert IF-THEN rules, with no exact plant model.
> Sensor input > Fuzzifier > Inference engine + rule base > Defuzzifier > Actuator
**Components**
- **Fuzzifier:** crisp input to membership degrees.
- **Knowledge base:** membership functions (data base) plus the rule base.
- **Inference engine:** finds each rule's firing strength and combines the outputs.
- **Defuzzifier:** fuzzy output to a crisp control value.
**Types**
- **Mamdani:** fuzzy consequents; intuitive, but defuzzification is costly.
- **Takagi-Sugeno:** consequents are functions, z = ax + by + c; output is a weighted average; efficient.
- **Table-based:** outputs precomputed in a lookup table for speed.
- **Self-organizing (adaptive):** changes its own rules or scaling from performance.
**Example:** IF error is large AND change is small THEN heater power is high.
For the 6-mark question focus on the diagram and components.
? 5 | 2 | In-Sem 2024: 5 | Define membership functions and describe their types.
A membership function μA(x): X → [0, 1] gives the degree to which x belongs to fuzzy set A.
- **Triangular (a, b, c):** rises from a to a peak at b, falls to c. Simple and fast.
- **Trapezoidal (a, b, c, d):** has a flat top from b to c with full membership.
- **Gaussian:** μ = exp(−(x − c)² / 2σ²). Smooth, centre c, width σ.
- **Generalized bell:** smooth, with an adjustable slope and width.
- **Sigmoid:** open on one side; suits terms like "very large".
**Example:** triangular (20, 30, 40) at x = 25 gives (25 − 20) / (30 − 20) = 0.5.
Draw the first three shapes.
? 5 | 2 | In-Sem 2024: 5 | Explain the characteristics of a fuzzy set.
- **Support:** all x with μ(x) > 0.
- **Core:** all x with μ(x) = 1.
- **Boundary:** all x with 0 < μ(x) < 1.
- **Height:** the largest membership; a set is **normal** if its height is 1.
- **Crossover point:** where μ(x) = 0.5.
- **Alpha-cut:** the crisp set of all x with μ(x) ≥ α.
- **Convexity:** membership does not rise again after it starts to fall.
- **Cardinality:** the sum of all memberships.
Draw a trapezoid and mark the core on the flat top, the support at the base and the boundaries on the slopes.
? 4 | 2 | In-Sem 2024: 4 | Explain fuzzy inference with an example.
Fuzzy inference derives an output from fuzzy inputs using rules.
> Fuzzify > Apply rules > Aggregate > Defuzzify
**Example, fan control at 30 °C and 70% humidity:** hot = 0.6, humid = 0.8.
- Rule 1: IF hot AND humid THEN fast. Strength = min(0.6, 0.8) = 0.6.
- Rule 2: IF warm THEN medium, with warm = 0.4. Strength = 0.4.
- Clip each output set at its strength, combine with max, then take the centroid to get the fan speed.
? 10 | 3 | End-Sem 2025: 10 | Write short notes on evolutionary computation versus classical optimization, and on the ACO algorithm.
| Point | Evolutionary computation | Classical optimization
| Search start | Population of points | Single point
| Information used | Fitness only | Gradient, Hessian
| Transition | Probabilistic | Mostly deterministic
| Suitable functions | Discontinuous, multimodal, noisy | Smooth, convex, linear
| Local optima | Can escape | Often trapped
| Parallelism | Natural | Limited
| Guarantee | Near-optimal | Exact under its assumptions
**ACO algorithm**
- Set equal pheromone τ on all edges and place the ants.
- Each ant builds a solution, choosing the next node by probability:
= P(i→j) = [τij]^α · [ηij]^β / Σ [τ]^α · [η]^β, where ηij = 1 / dij
- Evaluate every ant's tour length L.
- Evaporate and deposit pheromone:
= τij ← (1 − ρ) τij + Σ Δτij, where Δτij = Q / Lk if ant k used edge ij
- Repeat until the iteration limit or no improvement; output the best tour.
**Parameters:** α weighs pheromone, β weighs distance, ρ is evaporation, Q is a constant.
**Use:** Travelling Salesman, network routing, scheduling.
? 8 | 3 | End-Sem 2025: 8 | Define swarm intelligence and explain Ant Colony Optimization.
**Swarm intelligence:** collective problem solving by many simple agents through local interaction, without central control.
**ACO** (Marco Dorigo, 1992) copies how ants find short paths. Ants communicate indirectly through pheromone, which is called stigmergy.
- Ants first explore at random.
- On a shorter path, ants return sooner, so its pheromone builds faster.
- Later ants prefer strong trails, which is positive feedback.
- Evaporation weakens old trails and prevents early convergence.
> Initialize τ > Build tours > Evaluate > Evaporate > Deposit > Repeat
= P(i→j) = [τij]^α · [ηij]^β / Σ [τ]^α · [η]^β
= τij ← (1 − ρ) τij + Σ Q / Lk
**Example (TSP):** cities are nodes; an ant visits each city once, keeps a tabu list of visited cities, and shorter tours deposit more pheromone.
**Advantages:** parallel, adapts to changing graphs. **Limits:** convergence time is uncertain and parameters need tuning.
? 10 | 3 | End-Sem 2025: 10 | Write short notes on tournament selection and constraint handling.
**Tournament selection**
- Pick k individuals at random from the population.
- Compare their fitness; the best becomes a parent.
- Repeat until enough parents are chosen.
Example: with k = 3 and fitness values 12, 30, 21, the individual with 30 wins.
- A larger k raises selection pressure and speeds convergence; a smaller k keeps diversity.
- **Advantages:** no fitness scaling or sorting, works with negative fitness, easy to run in parallel.
**Constraint handling** deals with solutions that break limits such as g(x) ≤ 0.
- **Rejection (death penalty):** discard infeasible solutions. Simple but wasteful.
- **Penalty function:** reduce fitness by the amount of violation. The penalty can be static, dynamic or adaptive.
= F(x) = f(x) + r · Σ max(0, gi(x))², for minimization
- **Repair:** convert an infeasible solution to a nearby feasible one.
- **Special operators and coding:** permutation crossover in TSP always gives valid tours.
- **Feasibility rules:** a feasible solution beats an infeasible one; between two infeasible ones the smaller violation wins.
- **Multi-objective:** treat violation as another objective.
? 8 | 3 | End-Sem 2025: 8 | Explain genetic operators and their role in evolutionary algorithms.
**Selection:** chooses fitter individuals as parents. Methods: roulette wheel, rank, tournament. Role: exploitation, drives the population towards good regions.
**Crossover:** combines two parents, usually with probability 0.6 to 0.9. Role: joins good building blocks.
= 1101|0010 and 0110|1101 → 1101|1101 and 0110|0010
**Mutation:** changes genes at random with a small probability, such as 1/string length. Role: keeps diversity and restores lost alleles.
= 1101**0**010 → 1101**1**010
**Elitism (replacement):** copies the best individuals unchanged. Role: the best fitness never gets worse.
| Operator | Main role | If too strong
| Selection | Exploitation | Premature convergence
| Crossover | Recombination | Breaks good strings
| Mutation | Exploration | Becomes random search
A balance of exploration and exploitation decides the quality of the result.
? 6 | 3 | End-Sem 2024: 6 | Explain key performance measures for evaluating evolutionary algorithms.
- **Best fitness:** quality of the final solution or its error from the known optimum.
- **Mean best fitness and standard deviation:** over many runs, because the method is stochastic. Low deviation means reliability.
- **Success rate:** share of runs that reach the target quality.
- **Convergence speed:** generations or fitness evaluations needed to reach the target.
- **Diversity:** spread of the population; warns of premature convergence.
- **Efficiency:** CPU time and memory.
- **Robustness and scalability:** performance across problems and as dimensions grow.
Use at least 30 independent runs and plot best and average fitness against generations.
? 6 | 3 | End-Sem 2024: 6 | Define genetic programming and explain its use in symbolic regression.
**Definition:** genetic programming (Koza) evolves computer programs or expressions, usually stored as trees. Internal nodes are functions (+, −, ×, sin); leaves are terminals (x, constants).
**Symbolic regression** finds both the form and the coefficients of an equation that fits data; ordinary regression fixes the form first.
- Choose function set {+, −, ×} and terminal set {x, constants}.
- Create random trees.
- Fitness is the error, such as the sum of (y − ŷ)².
- Select; crossover swaps subtrees; mutation replaces a subtree.
- Repeat until the error is small.
**Example:** for points (0, 1), (1, 3), (2, 7), GP can discover x² + x + 1, stored as the tree + ( + (× x x) x ) 1.
**Limit:** trees grow needlessly large (bloat), so a size penalty is added.
? 6 | 3 | End-Sem 2024: 6 | Discuss the importance of selection in evolutionary algorithms and its effect on convergence.
Selection decides which individuals reproduce; it is the only operator that directs the search using fitness.
- **Selection pressure:** how strongly fitter individuals are favoured.
- **High pressure:** fast convergence, but diversity falls and the search may settle on a local optimum.
- **Low pressure:** good diversity, but convergence is slow and near random.
- **Takeover time:** generations for the best individual to fill the population; shorter means higher pressure.
- **Methods:** roulette can be dominated by one super-fit individual; rank keeps the pressure steady; tournament controls it through size k.
- **Elitism** keeps the best solution, so quality never falls.
**Conclusion:** start with lower pressure to explore and raise it later to refine.
? 6 | 3 | End-Sem 2024: 6 | Explain the concept of population in evolutionary computing and its significance.
A population is the set of candidate solutions held in one generation.
- **Parallel search:** covers many regions at once.
- **Diversity:** supplies varied genes for crossover.
- **Avoids local optima:** other members can continue if some are trapped.
- **Size trade-off:** too small converges early; too large costs more evaluations. Sizes of 50 to 200 are common starting points.
- **Initialization:** random for coverage, or seeded with known good solutions.
- **Models:** generational (whole population replaced), steady state (a few replaced), island (subpopulations exchange members).
**Example:** in TSP with 100 individuals, each is one city order; fitness is 1 / tour length.
? 6 | 3 | End-Sem 2024: 6 | Compare genetic algorithms, evolution strategies and evolutionary programming.
| Point | GA | ES | EP
| Pioneer | Holland | Rechenberg, Schwefel | L. Fogel
| Representation | Binary, others | Real vectors | Finite state machines, real vectors
| Main operator | Crossover | Mutation | Mutation only
| Crossover | Yes | Optional | No
| Mutation | Small, bit flip | Gaussian, self-adaptive | Gaussian, self-adaptive
| Survivor choice | Often generational | (μ, λ) or (μ + λ) | Stochastic tournament
| Typical use | Combinatorial problems | Continuous parameters | Prediction, control
**Common points:** all use a population, fitness, variation and selection. **Extra line if genetic programming is asked:** GP evolves trees or programs mainly by subtree crossover.
? 10 | 4 | End-Sem 2025: 10 | Explain search space, genes, allele, trait, genotype and phenotype.
Use one running example: maximize f(x) = x² for x from 0 to 15, coded in 4 bits.
- **Search space:** the set of all possible solutions. Here it holds 16 values, 0000 to 1111. Its size grows exponentially with string length.
- **Gene:** the basic unit of a chromosome that codes one feature or part of it. Here each bit is a gene.
- **Allele:** the value that a gene can take. For a binary gene the alleles are 0 and 1.
- **Trait:** the characteristic expressed by genes, such as the size of x, or eye colour in biology.
- **Genotype:** the coded form on which operators act: 1011.
- **Phenotype:** the decoded solution that is evaluated: x = 11, fitness 121.
> Genotype 1011 > Decode > Phenotype x = 11 > Evaluate > Fitness 121
**Chromosome and locus:** 1011 is the chromosome; a gene's position is its locus.
**Why the split matters:** crossover and mutation work on the genotype, while fitness is measured on the phenotype. A good encoding lets small genotype changes cause small phenotype changes.
? 7 | 4 | End-Sem 2025: 7, End-Sem 2024: 6 | Explain selection strategies and the stopping conditions of a genetic algorithm.
**Selection** picks parents according to fitness.
- **Roulette wheel:** probability Pi = fi / Σf. For fitness 10, 30, 60 the shares are 10%, 30%, 60%.
- **Stochastic universal sampling:** one spin with evenly spaced pointers; less random error.
- **Rank:** probability depends on rank, not raw fitness, so no one dominates.
- **Tournament:** best of k random individuals.
- **Elitism:** the best few pass on unchanged.
**Stopping conditions**
- Maximum number of generations reached.
- Target fitness reached.
- No improvement for a set number of generations.
- Population diversity below a threshold.
- Time or evaluation limit reached.
When any condition is met, the GA stops and returns the best individual found so far. The 2024 paper asked selection and stopping as two separate 6-mark questions: expand the relevant half and add an example.
? 6 | 4 | End-Sem 2024: 6 | Explain the concept of an individual in genetic algorithms and its role in optimization.
An individual is one candidate solution, stored as a chromosome with a fitness value.
- **Structure:** genes → chromosome → individual → population.
- **Two forms:** genotype (code) and phenotype (decoded solution).
- **Role:** samples one point of the search space.
- Its **fitness** decides its chance to reproduce or survive.
- As a **parent** it passes good building blocks to offspring.
- The **best individual** at the end is the answer.
**Example (knapsack with 5 items):** 10110 means items 1, 3 and 4 are taken. Fitness is the total value, or 0 if the weight limit is broken.
? 6 | 4 | End-Sem 2025: 6, End-Sem 2024: 6 | Explain the Messy Genetic Algorithm.
A messy GA (Goldberg, 1989) uses variable-length strings of (gene position, value) pairs, so genes may appear in any order.
= ((2,1) (1,0) (4,1) (2,0))
- **Over-specified:** gene 2 appears twice. First come, first served from left to right, so gene 2 = 1.
- **Under-specified:** gene 3 is missing. Its value is taken from a competitive template.
- **Operators:** cut and splice replace ordinary crossover.
> Initialization > Primordial phase: select good building blocks > Juxtapositional phase: cut and splice
**Why:** in a canonical GA, related genes far apart are often split by crossover. A messy GA can place them together, which helps on deceptive problems.
**Limit:** the first population must hold many building blocks, so it is costly.
? 6 | 4 | End-Sem 2025: 6 | Explain types of crossover and mutation.
**Crossover**
- **Single point:** swap tails after one cut. 1100|11 and 0011|00 give 110000 and 001111.
- **Two point:** swap the part between two cuts.
- **Uniform:** each gene is taken from either parent by a random mask.
- **Arithmetic:** child = αA + (1 − α)B, for real values.
- **Order or PMX:** for permutations such as TSP routes.
**Mutation**
- **Bit flip:** 1010 becomes 1000.
- **Swap:** exchange two genes.
- **Inversion:** reverse a section.
- **Scramble:** shuffle a section.
- **Gaussian:** add small random noise to a real gene.
Crossover shares existing material; mutation introduces new material.
? 5 | 4 | End-Sem 2025: 5 | Explain binary and floating-point representations.
**Binary:** a chromosome is a string of bits. To decode n bits to the range [a, b]:
= x = a + decimal value × (b − a) / (2ⁿ − 1)
Example: 1011 for [0, 10] gives 11 × 10 / 15 = 7.33.
**Floating point:** each gene is a real number, such as (7.33, 2.15, 0.90).
| Binary | Floating point
| Precision limited by bits | High precision
| Long strings for many variables | Short strings
| Needs decoding | No decoding
| Bit flip, point crossover | Gaussian mutation, arithmetic crossover
| Best for discrete problems | Best for continuous problems
Binary also suffers from Hamming cliffs (0111 to 1000 changes four bits); Gray coding reduces this.
? 5 | 4 | End-Sem 2024: 5 | Explain the principles of the Holland Classifier System and its application.
A classifier system combines IF-THEN rules, a credit system and a genetic algorithm to learn from its environment.
- **Rules (classifiers):** condition and action over {0, 1, #}, where # matches anything. Example: 1#0 : 01.
- **Message system:** environment messages are matched with rule conditions.
- **Conflict resolution:** matching rules bid by strength; winners act.
- **Bucket brigade:** passes reward back to the rules that led to success.
- **GA:** replaces weak rules with offspring of strong rules.
> Detectors > Match rules > Bid > Act > Reward > GA creates rules
**Applications:** robot control, game playing, data mining and gas pipeline control.
? 5 | 4 | End-Sem 2024: 5 | Explain initialization in genetic algorithms and its role.
Initialization creates the first population from which evolution starts.
- **Random:** genes drawn uniformly; gives wide coverage.
- **Heuristic or seeded:** adds known good solutions; faster but may reduce diversity.
- **Hybrid:** mostly random with a few seeds.
- **Valid coding:** each individual should satisfy the constraints, for example every city once in TSP.
- **Effect:** good spread avoids premature convergence and shortens the search.
**Example:** for 4-bit x, a population of four could be 0110, 1001, 0011, 1100.
? 9 | 5 | End-Sem 2025: 9, End-Sem 2024: 9 | Explain the Seq2Seq architecture and its role in neural machine translation.
**NMT** uses one neural network, trained end to end, to model the probability of a target sentence given the source sentence.
> Source words > Embedding > Encoder (LSTM/GRU) > Context vector > Decoder > Softmax > Target words
- **Encoder:** reads the source word by word and updates its hidden state.
- **Context vector:** the final state, a summary of the sentence.
- **Decoder:** starts from it and generates one word at a time until the end token.
= P(y | x) = Π P(yt | y1 … yt−1, c)
- **Training:** cross-entropy loss with teacher forcing, where the correct previous word is fed in.
- **Inference:** greedy or beam search.
- **Attention:** a single vector loses detail in long sentences, so the decoder forms a new context at each step.
= ct = Σ αti hi, where αti is the weight of source word i
**Example:** "I love music" → encoder → decoder → "मुझे संगीत पसंद है".
**Role in NMT:** handles different input and output lengths, learns word order and context, and removes the separate phrase tables of statistical translation.
**Limits:** slow sequential training, rare words, long sentences. Transformers address much of this with self-attention.
? 9 | 5 | End-Sem 2024: 9 | Compare Word2Vec and GloVe in how they generate word embeddings.
Both learn dense vectors in which words used in similar contexts lie close together.
**Word2Vec** (Google, 2013) is predictive. A shallow network slides a window over text.
- **CBOW:** predicts the centre word from context; fast.
- **Skip-gram:** predicts context from the centre word; better for rare words.
- Negative sampling reduces the cost of softmax.
**GloVe** (Stanford, 2014) is count-based. It builds a word co-occurrence matrix X and fits vectors to it.
= J = Σ f(Xij) (wi · wj + bi + bj − log Xij)²
| Point | Word2Vec | GloVe
| Type | Predictive | Count-based, matrix factorization
| Information | Local window | Global co-occurrence
| Training | One window at a time | On non-zero matrix entries
| Memory | Lower | Higher, stores counts
| Loss | Log loss, negative sampling | Weighted least squares
| New data | Easier to continue | Counts must be rebuilt
**Similarity:** king − man + woman ≈ queen works with both.
**Shared limits:** one vector per word, so "bank" has one meaning; unseen words have none.
**Choice:** Word2Vec for streaming or large text, GloVe when global statistics matter; results are often similar.
? 9 | 5 | End-Sem 2024: 9, End-Sem 2025: 5 | Explain how BERT works, its advantages over traditional language models, and its applications.
**BERT** (Bidirectional Encoder Representations from Transformers, Google 2018) is a stack of Transformer encoders: 12 layers in Base, 24 in Large.
> [CLS] tokens [SEP] > Token + segment + position embeddings > Encoder layers > Contextual vectors > Task layer
**Pre-training**
- **Masked language model:** about 15% of tokens are selected and predicted from both sides. "The man went to the [MASK]" → "store".
- **Next sentence prediction:** decides whether sentence B follows sentence A.
**Fine-tuning:** add a small output layer and train briefly on labelled data.
**Self-attention:** each word weighs every other word, so "bank" gets different vectors in "river bank" and "bank loan".
| Traditional model | BERT
| Left-to-right or fixed window | Both directions together
| One vector per word | Vector depends on context
| Trained per task | Pre-trained once, fine-tuned
| Weak on long dependencies | Strong through attention
**Applications:** question answering, sentiment analysis, named entity recognition, search and text classification.
**Limits:** heavy computation, usually 512 tokens, not built for text generation.
For 5 marks, write the idea, the two pre-training tasks and three applications.
? 9 | 5 | End-Sem 2024: 9 | Describe the TF-IDF weighting scheme and its significance in text representation.
TF-IDF scores how important a word is to one document within a collection.
= TF(t, d) = count of t in d / total words in d
= IDF(t) = log(N / df(t))
= TF-IDF = TF × IDF
Here N is the number of documents and df(t) is the number containing t.
**Worked example:** "fuzzy" appears 2 times in a 10-word document and in 2 of 10 documents.
- TF = 2/10 = 0.2
- IDF = log10(10/2) = 0.699
- TF-IDF = 0.2 × 0.699 = 0.14
- "the" appears in all 10 documents: IDF = log10(1) = 0, so its score is 0.
> Clean text > Tokenize > Compute TF > Compute IDF > Multiply > Document vector
**Significance**
- Lowers common words and raises distinctive ones, unlike Bag of Words.
- Simple, fast and needs no training.
- Used in search ranking, document similarity, keyword extraction and spam filtering.
**Limits:** ignores word order and meaning, treats synonyms as unrelated, gives large sparse vectors, and cannot score new words.
? 9 | 5 | End-Sem 2025: 9 | Define BLEU and BERT scores, and compare traditional and neural translation metrics.
**BLEU** measures how many n-grams of the machine output also occur in the human reference, with a penalty for short output.
= BLEU = BP · exp( Σ wn log pn ), BP = 1 if c > r, else e^(1 − r/c)
**Example:** reference "the cat is on the mat" (6 words), output "the cat is on mat" (5 words).
- p1 = 5/5 = 1; p2 = 3/4 = 0.75; BP = e^(1 − 6/5) = 0.82
- BLEU-2 = 0.82 × √(1 × 0.75) ≈ 0.71
**BERTScore** embeds the words of both sentences with BERT, matches each to its most similar word by cosine similarity, and reports precision, recall and F1.
| Point | Traditional (BLEU, METEOR, TER) | Neural (BERTScore, COMET)
| Basis | Word or n-gram overlap | Contextual embeddings
| Synonyms | Mostly penalized | Recognized
| Speed | Very fast | Slower, may need a GPU
| Explainable | Easy | Harder
| Human agreement | Lower for good systems | Usually higher
| Dependence | Language independent | Needs a pre-trained model
**Example of the difference:** "movie" for "film" fails in BLEU but scores high in BERTScore.
**Conclusion:** report BLEU for comparison with older work and a neural metric for meaning.
? 8 | 5 | End-Sem 2025: 8 | Explain Bag of Words, TF-IDF, Word2Vec and GloVe.
**Bag of Words:** counts each vocabulary word and ignores order. With vocabulary (I, like, AI, ML), "I like AI" becomes [1, 1, 1, 0]. Simple, but sparse and without meaning.
**TF-IDF:** multiplies term frequency by log(N/df), so common words score low and distinctive ones high. Still sparse.
**Word2Vec:** a shallow network learns dense vectors from local windows. CBOW predicts the word from context; Skip-gram predicts context from the word. king − man + woman ≈ queen.
**GloVe:** learns dense vectors from the global co-occurrence matrix, so that the dot product of two vectors approximates the log of their co-occurrence.
| Method | Vector | Meaning | Learned
| BoW | Sparse | No | No
| TF-IDF | Sparse | No | No
| Word2Vec | Dense | Yes | Local context
| GloVe | Dense | Yes | Global counts
? 5 | 5 | End-Sem 2025: 5 | Explain neural style transfer and its applications.
Neural style transfer creates an image with the content of image C and the style of image S, using a pre-trained CNN such as VGG-19.
> Content + style images > CNN features > Total loss > Update generated image > Repeat
- **Content loss:** difference of deep-layer features.
- **Style loss:** difference of Gram matrices, which capture texture and colour patterns.
= L = α · Lcontent + β · Lstyle
- The pixels of the generated image are updated, not the network weights.
**Applications:** photo filters, digital art, film and game design, fashion, and data augmentation.
? 9 | 6 | End-Sem 2024: 9, End-Sem 2025: 5 | Describe artificial immune models and their significance; compare them with the natural immune system.
**Artificial immune systems** are adaptive methods inspired by immune functions and applied to problem solving.
**Natural system:** innate immunity responds fast and generally; adaptive immunity uses B and T cells to learn specific antigens and remember them.
**Models**
- **Classical view (negative selection):** detectors that match "self" are deleted; the rest detect "non-self".
- **Clonal selection:** the best-matching cells are cloned and mutated.
- **Network theory:** antibodies recognize each other and form a self-regulating network.
- **Danger theory:** responds to danger signals, not to every foreign item.
- **Dendritic cell:** fuses signals to judge context.
| Natural | Artificial
| Antigen | Problem, pattern or anomaly
| Antibody | Candidate solution or detector
| Affinity | Match or fitness
| Cloning, hypermutation | Copy and vary good solutions
| Memory cells | Stored best solutions
| Billions of parallel cells | Limited data structures
**Significance in CI:** learning with memory, self/non-self discrimination, diversity, distributed operation and tolerance to noise.
**Uses:** intrusion detection, fault diagnosis, optimization, classification.
For the 5-mark question, write the natural system and the table.
? 9 | 6 | End-Sem 2024: 9, End-Sem 2025: 6 | Explain antigen-presenting cells and the Dendritic Cell Model.
**Antigen-presenting cells (APCs)** collect antigens, break them down and show fragments to T cells. Dendritic cells are the main APCs and link the innate and adaptive systems.
**Role in activation:** capture antigen in tissue → travel to a lymph node → present it with co-stimulation → T cells respond or tolerate.
**Dendritic Cell Algorithm** (Greensmith) uses the same idea for anomaly detection.
| Signal | Meaning | Network example
| PAMP | Known sign of attack | Many failed logins
| Danger | Possible damage | Sudden traffic rise
| Safe | Normal behaviour | Steady traffic
> Collect antigens + signals > Weighted sum > Reach migration limit > Mature or semi-mature > Score antigen
- **Semi-mature** cell: mostly safe signals, context 0.
- **Mature** cell: mostly danger signals, context 1.
- **MCAV** = mature presentations / all presentations of that antigen. Near 1 means anomalous.
**Example:** a process presented 10 times, 8 of them by mature cells, has MCAV 0.8 and is flagged at a threshold of 0.5.
**Problem solving:** intrusion and malware detection, sensor fault detection, robot security. For optimization, the signal idea can guide when to explore or exploit.
**Advantages:** no long training phase, low processing, fewer false alarms through signal fusion. **Limit:** signals must be mapped by hand.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Explain the network theory model in artificial immune systems.
**Idea (Jerne, 1974):** B cells recognize not only antigens but also each other. The immune system is a connected, self-regulating network that stays active even without antigen.
- **Paratope:** the part of an antibody that recognizes. **Idiotope:** the part that can be recognized.
- **Stimulation:** a cell that recognizes an antigen or another cell grows.
- **Suppression:** a cell that is recognized by others is reduced.
- **Balance:** weak cells die and new ones are added, so the network keeps a useful size and memory.
= Change in cell = stimulation by antigens + stimulation by network − suppression − natural death
> Present antigen > Compute affinity > Clone and mutate > Suppress similar cells > Add random cells > Repeat
**Understanding immune behaviour:** explains memory without antigen, tolerance to self and regulation of response strength.
**Algorithm example:** aiNet compresses data into a small network of representative cells; used in clustering, data analysis and multimodal optimization.
**Advantages:** controls redundancy, finds the number of clusters itself. **Limits:** many thresholds, costly affinity calculation.
For 6 marks, leave out the behaviour and limits paragraphs.
? 8 | 6 | End-Sem 2024: 8 | Discuss limitations and challenges of applying AIS models in the real world.
- **Representation:** antigens, antibodies and affinity must be designed for each problem.
- **Scaling:** negative selection needs a very large number of detectors in high dimensions.
- **Parameter tuning:** clone rate, mutation rate and thresholds strongly affect the result.
- **Changing "self":** normal behaviour drifts, so old detectors cause false alarms.
- **False positives and holes:** some abnormal patterns cannot be covered by any detector.
- **Computation:** cloning and affinity checks are slow for real-time data.
- **Weak theory:** convergence and performance are less understood than for other methods.
- **Benchmarks:** fewer standard tools and comparisons with deep learning.
- **Oversimplified biology:** real immune interactions are far richer.
**Remedies:** hybrid models with neural networks or GA, dimensionality reduction, online updating of self, parallel hardware and adaptive parameters.
**Example:** in intrusion detection a software update changes normal traffic, so an AIS trained earlier may flag valid users.
? 6 | 6 | End-Sem 2025: 6 | Explain how the clonal selection theory model contributes to artificial immune systems.
**Theory (Burnet):** when an antigen enters, only the B cells that match it multiply. Clones mutate, better matches survive, and some become memory cells.
**CLONALG steps**
- Create random antibodies (solutions).
- Compute affinity (fitness).
- Select the n best.
- Clone them; higher affinity gives more clones.
- Hypermutate the clones; higher affinity gives less mutation.
- Keep improved clones in memory and replace the worst with random ones.
> Select > Clone > Hypermutate > Re-select > Memory
**Contribution:** gives AIS its learning, memory and optimization ability; unlike a basic GA it needs no crossover and mutation depends on fitness.
**Uses:** pattern recognition, function optimization, scheduling.
? 6 | 6 | End-Sem 2025: 6 | Explain danger theory in artificial immune systems.
**Idea (Matzinger, 1994):** the immune system responds to danger, not simply to what is foreign. This explains why it tolerates food and helpful bacteria.
- **Danger signal:** sent by cells that are stressed or die abnormally.
- **Danger zone:** the area around the signal; only antigens there are considered.
- **Signal 1:** antigen recognition. **Signal 2:** co-stimulation that confirms danger. Without signal 2, no response.
> Damage > Danger signal > Danger zone > APC activated > Response
**In AIS:** signals can be high CPU load, memory errors or unusual traffic. An alert is raised only when a suspicious item occurs with such a signal.
**Benefits:** fewer false alarms and no need to define all of "self". **Challenge:** choosing the right danger signals.
? 5 | 6 | End-Sem 2025: 5 | Describe how the artificial immune system algorithm works.
> Define antigen > Initialize antibodies > Compute affinity > Select and clone > Mutate > Update memory > Stop?
- **Represent** the problem as an antigen and solutions as antibodies.
- **Initialize** a random antibody population.
- **Evaluate affinity**, for example 1 / (1 + distance).
- **Select and clone** the best in proportion to affinity.
- **Mutate** clones, less for better ones.
- **Replace** weak antibodies with new random ones and store the best as memory.
- **Repeat** until the target affinity or iteration limit is met.
`;
