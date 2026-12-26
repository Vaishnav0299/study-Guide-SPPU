(window.NOTES=window.NOTES||{}).dl=String.raw`
@ 1
Deep learning uses neural networks with many layers. Each layer turns its input into a slightly more useful representation: pixels, then edges, then shapes, then objects. Nobody hand-codes the features; the network learns them.
**Training loop.** Predict, measure the error with a loss function, find how each weight contributed (backpropagation), and move each weight a little to reduce the error (gradient descent).
> Input > Hidden layers > Output > Loss > Backpropagation > Update weights
**Hyperparameters** are set by you before training, such as learning rate and hidden units. **Parameters** are the weights, which are learned.
**Vanishing gradient.** Multiplying many small derivatives leaves early layers with almost no learning signal. **Exploding gradient** is the opposite.
@ 2
**Neuron.** Multiply inputs by weights, add a bias, apply an activation function.
**Perceptron.** One neuron can draw one straight boundary, so it can learn AND and OR but not XOR. A hidden layer solves XOR.
**Activation.** Without a non-linear activation, many layers collapse into one linear layer. Use ReLU in hidden layers, sigmoid for a yes/no output, softmax for many classes, linear for a number.
**Loss.** Mean squared error for regression, cross-entropy for classification, reconstruction loss for autoencoders.
@ 3
A CNN slides small filters over an image. Each filter looks for one pattern everywhere, so it needs far fewer weights than a fully connected network.
> Image > Convolution > ReLU > Pooling > Repeat > Flatten > Fully connected > Softmax
**Padding** adds a border so that size and edge information are kept. **Stride** is the step size of the filter. **Pooling** shrinks the map and keeps the strongest or average signal.
= Output size = (n − f + 2p) / s + 1
@ 4
An RNN reads a sequence one step at a time and carries a hidden state, which is its memory. The same weights are used at every step.
**Problem.** Over long sequences the gradient vanishes, so it forgets early words.
**LSTM.** Adds a cell state with three gates: forget, input and output. They decide what to erase, store and show.
**Bidirectional RNN** reads both ways. **Encoder-decoder** maps one sequence to another of a different length, as in translation.
@ 5
Discriminative models learn to tell classes apart. Generative models learn how the data itself looks, so they can create new samples.
**Boltzmann machine.** Gives each state an energy; likely states have low energy.
**Deep belief network.** Restricted Boltzmann machines stacked and trained layer by layer.
**GAN.** A generator (forger) makes fakes and a discriminator (detective) tries to catch them. Both improve until fakes look real.
@ 6
Reinforcement learning learns by trial and reward. An agent sees a state, takes an action, gets a reward and moves to a new state. The goal is the largest total reward.
**MDP.** The formal model: states, actions, transition probabilities, rewards and a discount factor.
**Q-learning.** Keeps a table of how good each action is in each state. **DQN** replaces the table with a neural network. **DRQN** adds an LSTM for when the agent cannot see everything.
? 5 | 1 | In-Sem 2024: 5, In-Sem 2025: 5 | Describe the advantages and challenges of deep learning.
**Advantages**
- Learns features automatically from raw data.
- Handles images, text and audio.
- Accuracy keeps improving with more data.
- Transfer learning reuses trained models.
**Challenges**
- Needs large labelled data and costly GPUs.
- Works as a black box, hard to explain.
- Can overfit or carry bias from the data.
- Many hyperparameters to tune.
- Vanishing or exploding gradients in deep networks.
**Example:** a CNN reads X-rays well, but a doctor cannot easily see why it decided so.
? 5 | 1 | In-Sem 2024: 5, In-Sem 2025: 5 | Explain any five applications of deep learning.
- **Computer vision:** face recognition and object detection with CNNs.
- **Language processing:** translation, chatbots and summarization with Transformers.
- **Speech:** voice assistants convert speech to text.
- **Healthcare:** finding tumours in scans, helping drug discovery.
- **Autonomous vehicles:** detecting lanes, people and signs.
- **Recommendation:** films and products suited to each user.
- **Finance:** fraud detection.
Write one line on the input, the model and the output for each.
? 5 | 1 | In-Sem 2024: 5, In-Sem 2025: 5 | What are hyperparameters? List them and explain any two.
Hyperparameters are settings chosen before training; they control how the network learns.
**List:** learning rate, batch size, epochs, hidden layers and units, momentum, regularization strength, dropout rate, sparsity, activation function.
**Learning rate (η):** size of each weight update.
= w ← w − η · ∂L/∂w
- Too high: overshoots or diverges. Too low: very slow. Common start: 0.001 with Adam.
**Regularization:** discourages overfitting.
- L2 adds λΣw² to the loss and keeps weights small; L1 drives some to zero; dropout switches off random units.
**How to choose:** grid search, random search or Bayesian search on a validation set.
? 5 | 1 | In-Sem 2024: 5, In-Sem 2025: 5 | List optimization algorithms used in deep learning and describe one.
| Optimizer | Idea
| SGD | One step per mini-batch
| Momentum | Adds a share of the last step, smoother path
| AdaGrad | Smaller steps for frequently updated weights
| RMSProp | Uses a moving average of squared gradients
| Adam | Momentum plus RMSProp
**Adam**
= m = β1·m + (1 − β1)·g ; v = β2·v + (1 − β2)·g²
= w ← w − η · m̂ / (√v̂ + ε)
- m is the average gradient, v the average squared gradient; m̂ and v̂ are corrected for their zero start.
- Usual values: β1 = 0.9, β2 = 0.999, η = 0.001.
- **Advantages:** a separate step for each weight, fast, little tuning.
? 5 | 1 | In-Sem 2024: 5 | Describe underfitting, overfitting and the bias-variance trade-off.
| Point | Underfitting | Overfitting
| Model | Too simple | Too complex
| Training error | High | Low
| Test error | High | High
| Cause | High bias | High variance
| Remedy | Bigger model, more training | More data, dropout, L2, early stopping
= Expected error = bias² + variance + irreducible noise
**Trade-off:** as complexity rises, bias falls but variance grows. The best model has the lowest total error on validation data.
**Example:** a straight line underfits curved data; a degree-15 polynomial through 10 points overfits.
Draw the U-shaped test error curve.
? 5 | 1 | In-Sem 2025: 5 | Explain how deep learning works.
> Input x > Layers with weights > Prediction ŷ > Loss(ŷ, y) > Optimizer > New weights
- **Layers** transform input into better representations.
- **Weights** start random, so the first predictions are poor.
- The **loss function** measures the distance from the true target.
- **Backpropagation** finds each weight's share of the error.
- The **optimizer** adjusts weights to reduce the loss.
- The loop repeats over many batches and epochs.
**Example:** in digit recognition, early layers find strokes, later layers find loops, and the output gives a probability for each digit.
? 5 | 1 | In-Sem 2025: 5 | Describe the vanishing and exploding gradient problems.
Backpropagation multiplies derivatives layer by layer.
**Vanishing:** if the factors are below 1, the gradient shrinks to nearly zero. The sigmoid derivative is at most 0.25, so ten layers give at most 0.25¹⁰ ≈ 0.000001. Early layers stop learning.
**Exploding:** if the factors are above 1, the gradient grows hugely (1.5⁵⁰ ≈ 600 million), so weights become unstable or NaN.
| Problem | Remedies
| Vanishing | ReLU, He or Xavier initialization, batch normalization, skip connections, LSTM
| Exploding | Gradient clipping, smaller learning rate, careful initialization
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 5 | Describe the backpropagation algorithm. How is a neural network trained?
> Initialize weights > Forward pass > Compute loss > Backward pass > Update > Repeat
- **Forward pass:** z = wx + b, a = f(z), layer by layer.
- **Loss:** L = ½(y − ŷ)².
- **Backward pass:** use the chain rule from output to input.
= ∂L/∂w = ∂L/∂a · ∂a/∂z · ∂z/∂w
- **Update:** w ← w − η ∂L/∂w.
**Example:** linear neuron, x = 1, w = 0.5, b = 0, target 1, η = 0.1. Output = 0.5; gradient = (0.5 − 1) × 1 = −0.5; new w = 0.5 + 0.05 = 0.55. The error has reduced.
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 5 | Compare biological and artificial neurons.
> Dendrites: receive > Cell body: sums > Axon: carries > Synapse: passes on
> Inputs > Weighted sum + bias > Activation > Output
| Biological | Artificial
| Dendrites | Inputs
| Synapse strength | Weights
| Cell body | Summation
| Firing threshold | Bias and activation
| Axon | Output
| Slow (milliseconds), massively parallel | Fast electronic operations
| Learns by changing synapses | Learns by gradient descent
| Low power, tolerates damage | High power, less tolerant
= y = f(Σ wi xi + b)
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 5 | Explain the perceptron and multilayer feed-forward networks.
**Perceptron:** a single neuron with a step activation.
= y = 1 if Σ wi xi + b ≥ 0, else 0
- Learning rule: w ← w + η(t − y)x.
- AND: w1 = w2 = 1, b = −1.5. OR: b = −0.5. It cannot solve XOR, which is not linearly separable.
**Multilayer perceptron:** input layer, one or more hidden layers and an output layer. Data flows forward only; adjacent layers are fully connected.
> Input layer > Hidden layers > Output layer
- Hidden layers with non-linear activation form curved boundaries.
- Trained by backpropagation.
- **XOR** = (OR) AND NOT (AND), using two hidden neurons.
? 5 | 2 | In-Sem 2024: 5 | Describe any five activation functions.
| Function | Formula | Range | Use
| Linear | x | −∞ to ∞ | Regression output
| Sigmoid | 1 / (1 + e⁻ˣ) | 0 to 1 | Binary output
| Tanh | (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ) | −1 to 1 | RNN hidden state
| ReLU | max(0, x) | 0 to ∞ | CNN and MLP hidden layers
| Softmax | eˣⁱ / Σ eˣʲ | 0 to 1, sums to 1 | Multi-class output
- Hard tanh clips x to the range −1 to 1; it is cheaper than tanh.
- Sigmoid and tanh saturate, which causes vanishing gradients.
- ReLU is fast, but units can die for negative input; Leaky ReLU fixes this.
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 5 | Why are activation functions needed, and how do you select one?
**Need**
- Add non-linearity; without it, W2(W1x) is still one linear layer.
- Let the network learn complex boundaries such as XOR.
- Control the output range and decide how strongly a neuron fires.
**Selection**
| Place | Choice
| Hidden layers, CNN or MLP | ReLU, Leaky ReLU
| Hidden state in RNN | Tanh
| Binary output | Sigmoid
| Multi-class output | Softmax
| Multi-label output | Sigmoid per class
| Regression output | Linear
**Example:** cat, dog or horse: ReLU in hidden layers and softmax at the output, giving for example 0.7, 0.2, 0.1.
? 5 | 2 | In-Sem 2024: 5, In-Sem 2025: 5 | Define loss functions for classification and regression. How do you choose output and loss together?
A loss function gives one number that shows how wrong a prediction is.
**Regression**
- MSE = (1/n) Σ(y − ŷ)²; punishes large errors. MAE = (1/n) Σ|y − ŷ|; robust to outliers.
- Example: true 3, 5 and predicted 2, 7 give MSE = (1 + 4)/2 = 2.5 and MAE = 1.5.
**Classification**
- Binary cross-entropy = −[y log p + (1 − y) log(1 − p)].
- Example with y = 1: p = 0.9 gives 0.11; p = 0.1 gives 2.30.
- Categorical cross-entropy for many classes; hinge loss for margins.
| Problem | Output layer | Loss
| House price | Linear | MSE
| Spam or not | Sigmoid | Binary cross-entropy
| Digit 0 to 9 | Softmax | Categorical cross-entropy
The 2025 paper asked classification and regression as separate questions.
? 5 | 2 | In-Sem 2024: 5 | Explain loss functions for reconstruction.
Reconstruction loss measures how closely a network rebuilds its own input. It is used in autoencoders and restricted Boltzmann machines.
> Input x > Encoder > Code z > Decoder > Output x̂
- **MSE:** ‖x − x̂‖², for real-valued data.
- **Binary cross-entropy:** for pixels scaled from 0 to 1.
- **KL divergence:** compares two distributions.
= D(P‖Q) = Σ P(x) log( P(x) / Q(x) )
- A variational autoencoder uses reconstruction loss plus KL divergence.
**Example:** train on normal transactions; a high reconstruction error marks a possible fraud.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 8 | Explain pooling in CNNs, why it is used, and compare max and average pooling.
**Pooling** slides a window over each feature map and replaces it with one summary value. It has no weights.
**Why**
- Reduces width and height, so less memory and computation.
- Fewer later parameters, which limits overfitting.
- Gives tolerance to small shifts.
- Enlarges the area that later layers see.
**Example,** 2 × 2 window, stride 2, on this map:
| c1 | c2 | c3 | c4
| 1 | 3 | 2 | 4
| 5 | 6 | 1 | 2
| 7 | 2 | 3 | 0
| 1 | 2 | 4 | 1
- **Max pooling:** [6, 4; 7, 4]
- **Average pooling:** [3.75, 2.25; 3, 2]
The 4 × 4 map becomes 2 × 2, a 75% reduction.
| Point | Max pooling | Average pooling
| Keeps | Strongest feature | Overall level
| Good for | Edges, texture | Smooth background
| Noise | A noisy peak can pass | Smooths noise
| Gradient | Only to the maximum | Shared by all
| Common place | Between convolution layers | End of the network
**Other types:** global average pooling (one value per map), L2 pooling. **Drawback:** exact position is lost; strided convolution is an alternative.
? 9 | 3 | End-Sem 2024: 9, End-Sem 2025: 8 | Explain padding and strides and their effect on feature-map size.
**Padding** adds extra pixels, usually zeros, around the input.
- **Why:** without it the map shrinks at every layer, and corner pixels are used less often than centre pixels.
- **Valid:** no padding; output shrinks. **Same:** p = (f − 1)/2 with stride 1; output size equals input size.
**Stride** is the number of pixels the filter moves each step.
- Stride 1 keeps detail; stride 2 roughly halves the size and saves computation.
= Output = ⌊(n − f + 2p) / s⌋ + 1
| Input n | Filter f | Padding p | Stride s | Output
| 32 | 5 | 0 | 1 | 28
| 32 | 5 | 2 | 1 | 32
| 7 | 3 | 0 | 1 | 5
| 7 | 3 | 0 | 2 | 3
**Working for row 2:** (32 − 5 + 4)/1 + 1 = 32.
**Volume:** the output depth equals the number of filters. A 32 × 32 × 3 image with 10 filters of 5 × 5, p = 2, s = 1 gives 32 × 32 × 10.
**Parameters in that layer:** (5 × 5 × 3 + 1) × 10 = 760.
**Trade-off:** more padding keeps borders; a larger stride is faster but may miss detail.
Draw a 5 × 5 input with a border of zeros and a 3 × 3 filter at its first two positions.
? 9 | 3 | End-Sem 2025: 9, End-Sem 2024: 5 | Describe the architecture of a CNN and the role of each component.
A CNN is a deep network for grid-like data such as images. It learns filters that detect local patterns.
> Input 32×32×3 > Conv + ReLU > Pool 16×16 > Conv + ReLU > Pool 8×8 > Flatten > Fully connected > Softmax
- **Input layer:** holds height × width × channels.
- **Convolution layer:** filters slide over the input and compute dot products, producing feature maps. Early filters find edges, later ones find parts and objects.
= S(i, j) = Σ Σ I(i + m, j + n) · K(m, n)
- **Padding and stride:** control the output size.
- **ReLU layer:** max(0, x) adds non-linearity and trains fast.
- **Pooling layer:** reduces size and adds shift tolerance.
- **Normalization:** local response or batch normalization keeps values stable.
- **Fully connected layer:** combines all features to decide the class.
- **Output layer:** softmax gives class probabilities.
- **Dropout:** reduces overfitting.
**Two key ideas:** local connections (each unit sees a small area) and weight sharing (one filter for the whole image).
**Interleaving:** a typical pattern is conv-ReLU repeated two or three times, then pool, with fully connected layers at the end.
**Examples:** LeNet, AlexNet (5 convolution and 3 fully connected layers), VGG-16 (stacked 3 × 3 filters).
? 9 | 3 | End-Sem 2025: 9 | Explain the role of the ReLU layer, how it differs from other activations and why it is preferred.
**ReLU** (Rectified Linear Unit) is applied to every value of a feature map after convolution.
= f(x) = max(0, x) ; f′(x) = 1 if x > 0, 0 if x < 0
**Example:** [−3, 2; 5, −1] becomes [0, 2; 5, 0]. The size does not change.
**Role**
- Adds non-linearity, so stacked layers can learn complex patterns.
- Keeps positive responses and removes negative ones.
- Produces sparse activations, which are efficient.
| Point | ReLU | Sigmoid | Tanh
| Range | 0 to ∞ | 0 to 1 | −1 to 1
| Largest derivative | 1 | 0.25 | 1, only at x = 0
| Saturation | Only for x < 0 | Both ends | Both ends
| Cost | One comparison | Exponential | Exponential
| Zero-centred | No | No | Yes
| Typical use | Hidden layers of CNN | Binary output | RNN
**Why preferred in convolution layers**
- For positive input the gradient is 1, so it does not shrink through many layers.
- Training converges several times faster than with tanh, as AlexNet reported.
- It is very cheap to compute on millions of values.
**Limits:** dying ReLU, when a neuron always gets negative input and stops learning; unbounded output.
**Variants:** Leaky ReLU (0.01x for x < 0), PReLU (learned slope), ELU (smooth negative side).
? 5 | 3 | End-Sem 2024: 5 | How do you determine the number of filters in each convolutional layer?
The number of filters equals the number of feature maps produced. It is a hyperparameter, not a calculated value.
- **Start small and increase:** 32, 64, 128, 256. Early layers need few simple edge detectors; deeper ones combine many patterns.
- **Double when pooling halves the size**, to balance computation.
- **Task complexity:** ten digits need fewer than 1,000 classes.
- **Data and hardware:** too many filters overfit and need memory.
- **Validate:** compare choices by grid or random search, or copy a proven design such as VGG.
= Parameters = (f × f × input channels + 1) × filters
Example: 64 filters of 3 × 3 on 32 channels: (9 × 32 + 1) × 64 = 18,496.
? 4 | 3 | End-Sem 2024: 4 | Define a CNN, state its purpose and explain how it differs from other networks.
**Definition:** a CNN is a neural network that uses convolution filters to learn spatial patterns from grid data such as images.
**Purpose:** automatic feature extraction, fewer parameters, and recognition regardless of position; used in classification, detection and segmentation.
| CNN | Fully connected network | RNN
| Local connections | All connected | Loop over time
| Shared filters | Separate weights | Shared over time
| Images | Tables | Sequences
A 200 × 200 × 3 image needs 120,000 weights per fully connected neuron, but only 76 for one 5 × 5 filter with bias.
The 2024 paper asked definition and purpose as separate 4-mark options.
? 9 | 4 | End-Sem 2024: 9, End-Sem 2025: 9 | Explain how RNN performance is evaluated: metrics, baseline models and hyperparameter selection.
**Metrics depend on the application**
| Application | Metric | Meaning
| Sentiment, spam | Accuracy, precision, recall, F1 | Correct classes
| Language model | Perplexity | Lower means better prediction
| Translation | BLEU | n-gram overlap with a reference
| Summarization | ROUGE | Recall of reference phrases
| Speech recognition | Word error rate | Wrong, missing, extra words
| Time series | RMSE, MAE, MAPE | Size of the error
= F1 = 2PR / (P + R) ; Perplexity = e^(average cross-entropy) ; WER = (S + D + I) / N
**Choosing:** use F1 when classes are unbalanced, recall when misses are costly, and human review for fluency.
**Default baselines**
- Start with something simple: last value for time series, logistic regression with TF-IDF for text, then a single-layer LSTM or GRU with Adam.
- A complex model is worth it only if it beats the baseline.
**Need more data?** If training error is high, enlarge the model. If training error is low but test error is high, gather data or regularize.
**Hyperparameters**
- Tune learning rate first, then hidden units, layers, dropout, sequence length and clipping.
- Use manual, grid, random or Bayesian search on validation data.
> Set goal > Baseline > Train > Diagnose > Tune > Test once
**Note:** split time series by time, never at random, or the future leaks into training.
? 9 | 4 | End-Sem 2025: 9, End-Sem 2024: 8 | Explain the LSTM unit, its gates, and how gated RNNs handle long-term dependencies.
**LSTM** (Hochreiter and Schmidhuber, 1997) is an RNN with a **cell state**, a memory line that runs through time with small, controlled changes.
> Forget gate: erase > Input gate: store > Cell update > Output gate: show
= Forget: ft = σ(Wf·[ht−1, xt] + bf)
= Input: it = σ(Wi·[ht−1, xt] + bi) ; C̃t = tanh(Wc·[ht−1, xt] + bc)
= Cell: Ct = ft × Ct−1 + it × C̃t
= Output: ot = σ(Wo·[ht−1, xt] + bo) ; ht = ot × tanh(Ct)
- Gates output 0 to 1: 0 blocks, 1 passes.
**Why it works:** the cell state is updated by addition. When the forget gate is near 1, the gradient passes back almost unchanged.
**Example:** in "The cats, which we saw in the park, were hungry", the cell keeps "plural" until it needs "were".
**GRU:** merges cell and hidden state and has two gates, update and reset. Fewer parameters, often similar accuracy.
| Point | LSTM | GRU
| Gates | 3 | 2
| States | Cell and hidden | Hidden only
| Speed | Slower | Faster
**Multiple time scales**
- **Skip connections:** link step t to t + d.
- **Leaky units:** h = αh(old) + (1 − α)new; α near 1 remembers long.
- **Removing short connections:** forces some units to work on a slow scale.
**Optimization help:** gradient clipping. Draw the cell with its three gates.
? 9 | 4 | End-Sem 2025: 9 | Explain RNN structure, unfolding, sequential data and the challenge of long-term dependencies.
An **RNN** processes a sequence by passing a hidden state from one step to the next.
= ht = tanh(W·ht−1 + U·xt + b) ; yt = softmax(V·ht + c)
- U: input to hidden, W: hidden to hidden, V: hidden to output.
**Unfolding the computational graph:** the loop is drawn as a chain, one copy per time step.
> h0 > h1 (reads x1) > h2 (reads x2) > h3 (reads x3) > Output
- Every copy shares the same U, W and V.
- The model therefore handles any length with a fixed number of parameters.
- The unfolded graph is trained as a feed-forward network by **backpropagation through time (BPTT)**.
**Sequential data:** ht summarizes everything read so far. For "I am from India, I speak ...", it carries "India" forward to predict "Hindi".
**Forms:** one-to-many (image caption), many-to-one (sentiment), many-to-many (translation, tagging).
**Long-term dependency challenge**
- The gradient over k steps contains W multiplied k times.
- If its effect is below 1, the gradient vanishes and early inputs are forgotten: 0.9⁵⁰ ≈ 0.005.
- If above 1, it explodes: 1.1⁵⁰ ≈ 117.
**Remedies:** LSTM or GRU, gradient clipping, skip connections, leaky units, echo state networks, truncated BPTT, attention.
? 9 | 4 | End-Sem 2025: 9 | Explain bidirectional RNNs and encoder-decoder architectures and how they improve RNNs.
**Bidirectional RNN:** two RNNs read the sequence, one left to right and one right to left. Their states are joined at each step.
= ht = [ h→t ; h←t ]
- A plain RNN knows only the past; this one also knows the future.
- **Example:** "Teddy bears are soft" and "Teddy Roosevelt was president": the next word tells whether Teddy is a name.
- **Uses:** named entity recognition, speech, handwriting.
- **Limit:** needs the full sequence, so not for live prediction.
**Encoder-decoder (Seq2Seq):** maps an input sequence to an output sequence of a different length.
> x1, x2, x3 > Encoder RNN > Context vector C > Decoder RNN > y1, y2
- The encoder compresses the input into C, its final state.
- The decoder begins from C and generates one item at a time, feeding each output back in.
- Trained to maximize the probability of the correct output, often with teacher forcing.
- **Example:** "How are you?" → "आप कैसे हैं?"
- **Attention** solves the bottleneck of one fixed vector by letting the decoder look at all encoder states.
| Point | Plain RNN | Bidirectional | Encoder-decoder
| Context | Past | Past and future | Whole input
| Output length | Tied to input | Same as input | Free
| Task | Next word | Tagging | Translation, summary
The two are often joined: a bidirectional encoder with an attention decoder.
? 9 | 4 | End-Sem 2024: 9 | Explain hyperparameters in neural networks and how they are selected for training RNNs.
Hyperparameters are set before training; weights are learned during it.
| Hyperparameter | Effect | Typical range
| Learning rate | Step size; the most important | 0.0001 to 0.01
| Hidden units | Memory capacity | 64 to 512
| Layers | Depth of features | 1 to 3
| Sequence length | How far BPTT looks back | 20 to 200
| Batch size | Speed and noise | 32 to 128
| Dropout | Reduces overfitting | 0.2 to 0.5
| Clipping norm | Stops explosion | 1 to 5
| Cell type | Vanilla, LSTM, GRU | LSTM or GRU
The ranges are common starting points, not fixed rules.
**Selection methods**
- **Manual:** change one value and watch training and validation loss.
- **Grid search:** tries every combination; costly.
- **Random search:** samples combinations; usually better for the same budget.
- **Bayesian optimization:** uses past results to choose the next trial.
- **Early stopping or Hyperband:** ends poor trials early.
> Split data > Baseline LSTM > Tune learning rate > Tune size > Add dropout > Final test
**RNN advice:** use clipping from the start; use dropout on non-recurrent connections; if loss becomes NaN, lower the learning rate.
**Example:** for sentiment analysis, 128 units overfit (train 98%, validation 82%); adding dropout 0.4 narrows the gap.
? 8 | 4 | End-Sem 2024: 8 | Compare RNNs and feedforward neural networks.
> Feedforward: Input > Hidden > Output
> RNN: Input > Hidden (loops to itself) > Output
| Point | Feedforward | RNN
| Data flow | One direction | Has a loop over time
| Memory | None | Hidden state
| Input size | Fixed | Any length
| Order of input | Ignored | Matters
| Weights | Different in each layer | Shared over time steps
| Training | Backpropagation | Backpropagation through time
| Gradient trouble | With depth | With sequence length too
| Parallel computing | Easy | Hard, steps depend on each other
| Uses | Image and table classification | Text, speech, time series
= Feedforward: h = f(Wx + b) ; RNN: ht = f(Uxt + Wht−1 + b)
**Example:** "dog bites man" and "man bites dog" have the same words. A feedforward network on word counts sees no difference; an RNN does.
**Conclusion:** use feedforward networks for independent fixed-size inputs and RNNs when order and context matter.
? 9 | 5 | End-Sem 2024: 9, End-Sem 2025: 9 | What is a GAN? Explain the generator, discriminator and training process.
**GAN** (Generative Adversarial Network, Goodfellow 2014) trains two networks against each other to create realistic data.
> Random noise z > Generator G > Fake sample > Discriminator D > Real or fake?
- **Generator:** turns random noise into a sample. Its aim is to fool D.
- **Discriminator:** a binary classifier. It receives real and fake samples and outputs the probability that the sample is real.
**Objective (minimax game)**
= min G max D V = E[log D(x)] + E[log(1 − D(G(z)))]
**Training**
- Take a batch of real samples and a batch of fakes.
- Update D to label real as 1 and fake as 0, with G frozen.
- Generate new fakes; update G so that D says 1, with D frozen.
- Repeat, alternating the two.
**Equilibrium:** when fakes match the real distribution, D cannot tell and outputs 0.5.
**Analogy:** a forger and a detective; each forces the other to improve.
**Practical detail:** early in training G uses −log D(G(z)), which gives stronger gradients.
**Example:** trained on face photos, G learns to produce faces of people who do not exist.
**Uses:** image synthesis, super-resolution, data augmentation.
**Limits:** unstable training and mode collapse.
? 9 | 5 | End-Sem 2024: 9, End-Sem 2025: 8 | Describe types of GANs, how they differ, and their applications.
| Type | Architecture change | Application
| Vanilla GAN | Fully connected G and D | Simple images such as digits
| DCGAN | Convolution layers, batch norm, no pooling | Faces, scenes
| Conditional GAN | Label given to both G and D | Generate a chosen digit or class
| WGAN | D becomes a critic with Wasserstein loss | Stable training
| CycleGAN | Two G and two D, cycle loss | Horse to zebra without pairs
| Pix2Pix | Conditional, paired images | Sketch to photo
| SRGAN | Adds perceptual loss | Sharper low-resolution images
| StyleGAN | Style controls at each layer | High-quality faces
**DCGAN:** the generator enlarges noise by transposed convolution; the discriminator shrinks images by strided convolution. More stable than the vanilla form.
**Conditional GAN:** learns P(x given y), so the output can be controlled.
= V = E[log D(x, y)] + E[log(1 − D(G(z, y), y))]
**CycleGAN:** turning a horse into a zebra and back must return the original image; this cycle-consistency loss replaces paired data.
**WGAN:** measures distance between distributions, so its loss tracks quality and mode collapse is reduced.
**Training differences:** vanilla and DCGAN use cross-entropy; WGAN updates the critic several times per generator step; Pix2Pix adds an L1 loss.
**Applications:** art, medical image augmentation, photo repair, game assets.
? 9 | 5 | End-Sem 2025: 9, End-Sem 2024: 8 | Explain deep generative models, how they differ from discriminative models, and their use in AI.
**Deep generative models** learn the probability distribution of data with deep networks, so they can produce new samples like it.
| Point | Generative | Discriminative
| Learns | P(x) or P(x, y) | P(y given x)
| Question | How is this data made? | Which class is it?
| Labels | Often not needed | Needed
| Output | New sample | Label or value
| Examples | GAN, VAE, DBN | CNN classifier, logistic regression
**Types**
- **Boltzmann machine and RBM:** energy-based; used for feature learning and recommendation.
- **Deep belief network:** stacked RBMs trained layer by layer, then fine-tuned.
- **Variational autoencoder:** encodes data into a smooth latent space and samples from it.
- **GAN:** generator against discriminator; sharp images.
- **Autoregressive models:** produce one item at a time, as GPT does with words.
- **Diffusion models:** start from noise and remove it step by step.
**Uses in machine learning and AI**
- Data augmentation when samples are few, such as rare disease scans.
- Anomaly detection: unusual data has low likelihood.
- Image creation, repair and super-resolution.
- Text, speech and music generation.
- Drug molecule design.
**Example:** a bank trains a model on real transactions and shares synthetic ones for testing.
**Concerns:** deepfakes, bias, copyright and high training cost.
? 8 | 5 | End-Sem 2025: 8 | Explain the structure and working of a Boltzmann machine and the role of energy.
A **Boltzmann machine** is a network of binary units with symmetric connections. It is stochastic: each unit switches on with a probability.
**Structure**
- **Visible units** hold the data; **hidden units** learn features.
- Every unit may connect to every other, with wij = wji and no self-connection.
- In a **restricted** Boltzmann machine (RBM), units in the same layer are not connected.
**Energy** of a state s:
= E(s) = − Σ wij si sj − Σ bi si
= P(s) = e^(−E(s)) / Z, where Z sums over all states
Low energy means high probability, like a ball resting at the bottom of a valley.
**Unit update**
= P(si = 1) = σ( Σ wij sj + bi )
**Learning:** lower the energy of real data and raise that of the model's own samples.
= Δwij = η ( ⟨si sj⟩ data − ⟨si sj⟩ model )
> Clamp data > Sample hidden > Free run > Compare > Update weights
RBMs use **contrastive divergence**, a short run in place of a full one.
**Example:** two units with w = 2 and no bias: E(1, 1) = −2 and the other states have E = 0, so (1, 1) is the most likely state.
**Uses:** feature learning, recommendation, building deep belief networks. **Limit:** full machines train very slowly because Z is hard to compute.
? 7 | 5 | End-Sem 2024: 7 | Describe common challenges of GANs and how to address them.
| Challenge | Meaning | Remedy
| Mode collapse | G makes only a few kinds of output | WGAN, mini-batch discrimination
| Non-convergence | G and D keep chasing each other | Lower or separate learning rates
| Vanishing gradient | D becomes too strong, G learns nothing | Non-saturating loss, WGAN-GP
| Instability | Sensitive to settings | DCGAN rules, spectral normalization
| Hard evaluation | Loss does not show quality | Inception Score, FID
| Overconfident D | Outputs near 0 or 1 | Label smoothing, 0.9 for real
| Cost and data | Needs GPUs and many images | Transfer learning, augmentation
**Example:** a GAN trained on digits that produces only 1s has collapsed to one mode.
**Good practice:** normalize images to −1 to 1, use Leaky ReLU in D, tanh at the output of G, and Adam.
**Ethical challenge:** deepfakes; use watermarks and detection tools.
? 3 | 5 | End-Sem 2024: 3 | List applications of GANs in computer vision.
- **Image generation:** new faces and scenes (StyleGAN).
- **Super-resolution:** sharpen low-resolution images (SRGAN).
- **Image translation:** sketch to photo, day to night (Pix2Pix, CycleGAN).
- **Inpainting:** fill missing parts of a photo.
- **Data augmentation:** extra medical images for training.
? 9 | 6 | End-Sem 2024: 9, End-Sem 2025: 6 | Explain deep reinforcement learning, how it extends RL, and its applications.
**Reinforcement learning** trains an agent by reward. **Deep learning** extracts features from raw data. **Deep RL** uses a deep network as the agent's policy or value function.
> State (image, sensors) > Deep network > Action > Environment > Reward > Update network
**Why combine them**
- A Q-table needs one row per state; a game screen has far too many states.
- A network generalizes to states it has not seen.
- It learns from raw input, with no hand-made features.
| Point | Traditional RL | Deep RL
| Value storage | Table | Neural network
| State space | Small, discrete | Large or continuous
| Features | Designed by hand | Learned
| Data and compute | Low | High
**Main methods**
- **Value-based:** DQN learns Q(s, a), with experience replay and a target network.
- **Policy-based:** REINFORCE learns the policy directly.
- **Actor-critic:** an actor chooses, a critic judges (A3C, PPO).
= Loss = ( r + γ max Q(s′, a′; θ⁻) − Q(s, a; θ) )²
**Applications:** Atari games, AlphaGo, robot control, driving decisions, data centre cooling, recommendations.
**Example:** a DQN for Atari takes four screen frames and outputs one value per joystick move.
**Limits:** needs many trials, reward design is hard, training is unstable, and safety matters in the real world.
? 8 | 6 | End-Sem 2024: 8, End-Sem 2025: 6 | Explain how reinforcement learning is applied to Tic-Tac-Toe.
| Element | In Tic-Tac-Toe
| Agent | The program playing X
| Environment | Board and opponent
| State | Position of X, O and blanks (at most 3⁹ = 19,683)
| Action | Place X in an empty cell
| Reward | Win +1, draw 0 or 0.5, loss −1
| Policy | Which cell to choose in each state
**Learning process**
- Start every state value at 0.5 (win = 1, loss = 0).
- At each turn, mostly pick the move with the highest value (exploit); sometimes pick at random (explore), for example 10% of the time.
- After each move, shift the old state's value towards the new one:
= V(s) ← V(s) + α [ V(s′) − V(s) ]
- Play thousands of games against itself or another player, reducing α slowly.
> See board > Choose cell > Opponent moves > Update value > Game ends > Repeat
**Example:** V(s) = 0.5, the next state is a win (1), α = 0.1. New V(s) = 0.5 + 0.1 × 0.5 = 0.55.
**Strategy learned:** take winning cells, block the opponent, prefer the centre and corners. No one programs these rules.
**Compared with minimax:** minimax assumes a perfect opponent and searches the tree; RL learns from experience and can exploit a weak one.
? 6 | 6 | End-Sem 2024: 6, End-Sem 2025: 6 | Explain the Markov Decision Process, its components and its role in RL.
An **MDP** is a mathematical model of step-by-step decisions with uncertain results.
- **S:** set of states. **A:** set of actions.
- **P(s′ | s, a):** probability of the next state.
- **R(s, a):** reward. **γ:** discount factor, 0 to 1.
**Markov property:** the next state depends only on the present state and action, not on history.
**Goal:** find the policy π that maximizes the expected return.
= Gt = Rt+1 + γRt+2 + γ²Rt+3 + …
= V*(s) = max a Σ P(s′ | s, a) [ R + γV*(s′) ]
**Example:** a cleaning robot. States: battery high, low. Actions: search, wait, recharge. Searching earns reward but may drain the battery.
**Role:** RL problems are written as MDPs; algorithms such as Q-learning solve them when P and R are unknown.
? 6 | 6 | End-Sem 2025: 6, End-Sem 2024: 5 | Describe the main challenges in reinforcement learning and ways to address them.
| Challenge | Technique
| Exploration versus exploitation | ε-greedy, UCB
| Delayed reward: which action caused it? | Discounting, TD learning
| Sample inefficiency | Experience replay, model-based RL
| Large state space | Deep networks
| Sparse reward | Reward shaping, curriculum learning
| Unstable training | Target network, clipping
| Partial observability | LSTM memory (DRQN)
| Safety in the real world | Simulation, constraints
| Poor reward design | Careful testing, learning from demonstrations
**Example:** in chess the reward comes only at the end, so the agent must find which of 40 moves mattered.
For 5 marks, explain any five.
? 6 | 6 | End-Sem 2025: 6 | Explain the basic framework of reinforcement learning.
> Agent sees state > Takes action > Environment responds > Reward + new state > Agent learns
- **Agent:** the learner and decision maker.
- **Environment:** everything it interacts with.
- **State (s):** the current situation.
- **Action (a):** a possible choice.
- **Reward (r):** a number showing how good the result was.
- **Policy (π):** maps states to actions.
- **Value function:** expected future reward from a state.
- **Model (optional):** predicts the next state and reward.
**Goal:** maximize total discounted reward, not only the next one.
**Example:** a robot in a maze: state = cell, action = move, reward = −1 per step and +10 at the exit, so it learns the shortest path.
? 6 | 6 | End-Sem 2025: 6 | Explain Q-learning and how Deep Q-Networks improve on it.
**Q-learning** learns the value of each action in each state from experience, without a model.
= Q(s, a) ← Q(s, a) + α [ r + γ max Q(s′, a′) − Q(s, a) ]
**Example:** Q = 2, r = 1, γ = 0.9, best next Q = 4, α = 0.5. Target = 4.6; new Q = 2 + 0.5 × 2.6 = 3.3.
**Problem:** the table becomes impossible for large or continuous states.
**DQN** uses a neural network Q(s, a; θ).
- **Experience replay:** stores past steps and trains on random batches, which breaks correlation.
- **Target network:** a slowly updated copy gives stable targets.
- **CNN input:** learns from raw images.
| Q-learning | DQN
| Table | Network
| Small state space | Very large
| No generalization | Generalizes
? 6 | 6 | End-Sem 2024: 6 | Describe the architecture of a deep Q recurrent network.
A **DRQN** adds an LSTM to a DQN so that the agent can remember. It is used when one observation does not show the full state (a POMDP).
> Single frame > Convolution layers > LSTM layer > Fully connected > Q-value per action
- **Convolution layers:** extract features from the image.
- **LSTM:** replaces the first fully connected layer and combines features over time.
- **Output layer:** one Q-value for each action.
- **Training:** replay stores whole episodes; sequences are sampled and trained by BPTT; a target network is still used.
**Example:** one frame of Pong shows the ball's place but not its direction. A DQN stacks four frames; a DRQN remembers with one.
**Advantage:** works with missing information. **Limit:** slower training.
`;
