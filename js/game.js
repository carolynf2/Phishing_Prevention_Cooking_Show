// Phishing Prevention Cooking Show - Game Logic

class PhishingCookingShow {
    constructor() {
        this.gameState = {
            episodesCompleted: 0,
            audienceRating: 'New Host',
            recipesMastered: 0,
            currentEpisode: null,
            currentRecipe: [],
            unlockedRecipes: [],
            completedEpisodes: []
        };

        this.loadGameState();
        this.initializeGame();
    }

    initializeGame() {
        this.generateIngredients();
        this.generateEpisodes();
        this.generateAudienceComments();
        this.updateMainMenuStats();
    }

    // Save and Load System
    saveGameState() {
        localStorage.setItem('phishingCookingShow', JSON.stringify(this.gameState));
    }

    loadGameState() {
        const saved = localStorage.getItem('phishingCookingShow');
        if (saved) {
            this.gameState = { ...this.gameState, ...JSON.parse(saved) };
        }
    }

    // Screen Management
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // Ingredients System
    generateIngredients() {
        this.ingredientCategories = {
            detection: {
                name: '🔍 Detection Spices',
                color: '#ff6b6b',
                ingredients: [
                    { id: 'sender-check', name: 'Sender Verification Salt', emoji: '🧂', description: 'Always verify the sender\'s identity' },
                    { id: 'domain-analysis', name: 'Domain Detective Pepper', emoji: '🌶️', description: 'Check for domain spoofing and typos' },
                    { id: 'link-inspection', name: 'URL Scanner Seasoning', emoji: '🔗', description: 'Hover and inspect all links before clicking' },
                    { id: 'grammar-check', name: 'Grammar Guardian Garlic', emoji: '🧄', description: 'Look for spelling and grammar mistakes' },
                    { id: 'urgency-detector', name: 'Urgency Alert Herbs', emoji: '🌿', description: 'Be suspicious of artificial urgency' }
                ]
            },
            protection: {
                name: '🛡️ Protection Proteins',
                color: '#4ecdc4',
                ingredients: [
                    { id: 'two-factor', name: 'Two-Factor Beef', emoji: '🥩', description: 'Enable 2FA on all important accounts' },
                    { id: 'strong-passwords', name: 'Password Power Chicken', emoji: '🍗', description: 'Use unique, complex passwords' },
                    { id: 'backup-verification', name: 'Verification Fish', emoji: '🐟', description: 'Always verify through official channels' },
                    { id: 'software-updates', name: 'Update Turkey', emoji: '🦃', description: 'Keep software and systems updated' },
                    { id: 'secure-networks', name: 'Network Shield Eggs', emoji: '🥚', description: 'Use secure, trusted networks' }
                ]
            },
            education: {
                name: '📚 Education Essentials',
                color: '#45b7d1',
                ingredients: [
                    { id: 'phishing-awareness', name: 'Phishing Knowledge Milk', emoji: '🥛', description: 'Learn common phishing tactics' },
                    { id: 'security-training', name: 'Training Bread', emoji: '🍞', description: 'Regular cybersecurity education' },
                    { id: 'incident-reporting', name: 'Reporting Rice', emoji: '🍚', description: 'Know how to report suspicious emails' },
                    { id: 'social-engineering', name: 'Social Engineering Flour', emoji: '🌾', description: 'Understand manipulation tactics' },
                    { id: 'company-policies', name: 'Policy Pasta', emoji: '🍝', description: 'Follow organizational security policies' }
                ]
            },
            technical: {
                name: '⚙️ Technical Tools',
                color: '#96ceb4',
                ingredients: [
                    { id: 'email-filters', name: 'Spam Filter Sugar', emoji: '🍯', description: 'Configure robust email filtering' },
                    { id: 'antivirus', name: 'Antivirus Vanilla', emoji: '🍦', description: 'Keep antivirus software active' },
                    { id: 'firewall', name: 'Firewall Frosting', emoji: '🧁', description: 'Maintain proper firewall settings' },
                    { id: 'browser-security', name: 'Browser Safety Syrup', emoji: '🍯', description: 'Use secure browser settings' },
                    { id: 'email-encryption', name: 'Encryption Chocolate', emoji: '🍫', description: 'Use encrypted email when needed' }
                ]
            },
            human: {
                name: '🤝 Human Habits',
                color: '#feca57',
                ingredients: [
                    { id: 'skeptical-mindset', name: 'Skeptic Cinnamon', emoji: '🍂', description: 'Maintain healthy skepticism' },
                    { id: 'pause-think', name: 'Think-First Thyme', emoji: '🌱', description: 'Pause before clicking or responding' },
                    { id: 'verify-requests', name: 'Verification Vinegar', emoji: '🥄', description: 'Verify unusual requests independently' },
                    { id: 'share-knowledge', name: 'Knowledge Nutmeg', emoji: '🥜', description: 'Share security knowledge with others' },
                    { id: 'stay-calm', name: 'Calm Cardamom', emoji: '☕', description: 'Stay calm under pressure tactics' }
                ]
            }
        };
    }

    // Episodes System
    generateEpisodes() {
        this.episodes = [
            {
                id: 'sender-spoofing',
                title: 'Suspicious Sender Soufflé',
                icon: '🍰',
                difficulty: 'easy',
                description: 'Learn to create the perfect recipe for detecting fake sender addresses and domain spoofing.',
                challenge: 'Create a recipe to identify and handle suspicious email senders',
                optimalIngredients: ['sender-check', 'domain-analysis', 'pause-think', 'verify-requests'],
                requiredCategories: ['detection', 'human'],
                minIngredients: 3,
                maxIngredients: 6,
                tips: [
                    'Always verify the sender before trusting an email',
                    'Check for misspelled domains and suspicious addresses',
                    'When in doubt, contact the sender through a different channel'
                ]
            },
            {
                id: 'urgent-scam',
                title: 'Urgency-Buster Bisque',
                icon: '🍲',
                difficulty: 'easy',
                description: 'Whip up a delicious defense against high-pressure, urgent phishing attempts.',
                challenge: 'Create a recipe to handle urgent, threatening phishing emails',
                optimalIngredients: ['urgency-detector', 'stay-calm', 'verify-requests', 'company-policies'],
                requiredCategories: ['detection', 'human'],
                minIngredients: 3,
                maxIngredients: 6,
                tips: [
                    'Legitimate urgent requests rarely come via email',
                    'Take time to think before acting on urgent messages',
                    'Verify urgent requests through official channels'
                ]
            },
            {
                id: 'credential-harvest',
                title: 'Credential Protection Casserole',
                icon: '🥘',
                difficulty: 'medium',
                description: 'Cook up a robust defense against password and credential harvesting attempts.',
                challenge: 'Create a comprehensive recipe to protect login credentials from phishing',
                optimalIngredients: ['two-factor', 'strong-passwords', 'link-inspection', 'phishing-awareness', 'browser-security'],
                requiredCategories: ['protection', 'technical'],
                minIngredients: 4,
                maxIngredients: 7,
                tips: [
                    'Never enter passwords from email links',
                    'Use unique passwords for different accounts',
                    'Enable 2FA wherever possible'
                ]
            },
            {
                id: 'social-engineering',
                title: 'Social Engineering Stir-Fry',
                icon: '🍜',
                difficulty: 'medium',
                description: 'Master the art of defending against sophisticated social engineering tactics.',
                challenge: 'Create a recipe to recognize and counter social engineering manipulation',
                optimalIngredients: ['social-engineering', 'skeptical-mindset', 'verification-fish', 'security-training', 'share-knowledge'],
                requiredCategories: ['education', 'human'],
                minIngredients: 4,
                maxIngredients: 7,
                tips: [
                    'Be wary of emotional manipulation in emails',
                    'Question requests that seem too convenient',
                    'Trust your instincts when something feels off'
                ]
            },
            {
                id: 'advanced-phishing',
                title: 'Advanced Threat Reduction',
                icon: '🍱',
                difficulty: 'hard',
                description: 'Create the ultimate defense against sophisticated, multi-vector phishing attacks.',
                challenge: 'Develop a comprehensive security recipe for advanced phishing threats',
                optimalIngredients: ['email-filters', 'antivirus', 'firewall', 'phishing-awareness', 'incident-reporting', 'two-factor', 'verification-vinegar'],
                requiredCategories: ['technical', 'protection', 'education'],
                minIngredients: 5,
                maxIngredients: 8,
                tips: [
                    'Layer multiple security measures for best protection',
                    'Keep all systems updated and monitored',
                    'Have a clear incident response plan'
                ]
            },
            {
                id: 'business-email',
                title: 'Business Email Compromise Broth',
                icon: '🍵',
                difficulty: 'hard',
                description: 'Brew the perfect defense against sophisticated business email compromise attacks.',
                challenge: 'Create a enterprise-level recipe to prevent BEC attacks',
                optimalIngredients: ['domain-analysis', 'email-encryption', 'company-policies', 'verification-fish', 'security-training', 'email-filters'],
                requiredCategories: ['technical', 'education', 'human'],
                minIngredients: 5,
                maxIngredients: 8,
                tips: [
                    'Verify all financial requests through separate channels',
                    'Be extra cautious with executive impersonation',
                    'Implement strong email authentication protocols'
                ]
            }
        ];
    }

    // Audience Comments System
    generateAudienceComments() {
        this.audienceComments = {
            positive: [
                { author: 'SecureSarah', text: 'Great recipe! I\'ll definitely try this at work!' },
                { author: 'CyberChef99', text: 'Perfect combination of ingredients! 🔒' },
                { author: 'PhishingFighter', text: 'This will help so many people stay safe!' },
                { author: 'TechTeacher', text: 'Excellent explanation, very clear!' },
                { author: 'SecuritySam', text: 'Love how you made cybersecurity fun! 👏' },
                { author: 'SafetyFirst', text: 'My company needs to see this recipe!' },
                { author: 'DigitalDefender', text: 'Chef Cyber does it again! Amazing! ⭐' }
            ],
            neutral: [
                { author: 'CuriousCarl', text: 'Interesting approach, but could use more detail' },
                { author: 'LearningLisa', text: 'Good recipe, would love to see more examples' },
                { author: 'OfficeOliver', text: 'Helpful, but how do I implement this at work?' },
                { author: 'StudentSteve', text: 'Makes sense, but seems complicated for beginners' },
                { author: 'WorkerWanda', text: 'Good tips, but I need more practice' }
            ],
            negative: [
                { author: 'SkepticalSid', text: 'Too basic, everyone knows this already' },
                { author: 'RushingRon', text: 'Takes too much time, need faster solutions' },
                { author: 'LazyLarry', text: 'Seems like a lot of work for emails...' },
                { author: 'ConfusedCathy', text: 'I don\'t understand some of these ingredients' }
            ]
        };
    }

    // UI Updates
    updateMainMenuStats() {
        document.getElementById('episodes-completed').textContent = this.gameState.episodesCompleted;
        document.getElementById('audience-rating').textContent = this.gameState.audienceRating;
        document.getElementById('recipes-mastered').textContent = this.gameState.recipesMastered;
    }

    updateAudienceRating() {
        const episodes = this.gameState.episodesCompleted;
        if (episodes >= 6) this.gameState.audienceRating = '🌟 Celebrity Chef';
        else if (episodes >= 4) this.gameState.audienceRating = '👑 Master Chef';
        else if (episodes >= 3) this.gameState.audienceRating = '🔥 Expert Chef';
        else if (episodes >= 2) this.gameState.audienceRating = '👨‍🍳 Skilled Chef';
        else if (episodes >= 1) this.gameState.audienceRating = '🥄 Junior Chef';
        else this.gameState.audienceRating = 'New Host';
    }

    // Show Management
    showIngredientsGuide() {
        this.displayIngredientsCatalog();
        this.showScreen('ingredients-guide');
    }

    displayIngredientsCatalog() {
        const catalog = document.getElementById('ingredients-catalog');
        catalog.innerHTML = '';

        Object.keys(this.ingredientCategories).forEach(categoryKey => {
            const category = this.ingredientCategories[categoryKey];
            const categoryDiv = document.createElement('div');
            categoryDiv.className = `ingredient-category ${categoryKey}`;
            categoryDiv.innerHTML = `
                <h3>${category.name}</h3>
                <ul class="ingredient-list">
                    ${category.ingredients.map(ingredient => `
                        <li class="ingredient-item">
                            <span class="ingredient-emoji">${ingredient.emoji}</span>
                            <div>
                                <strong>${ingredient.name}</strong>
                                <p>${ingredient.description}</p>
                            </div>
                        </li>
                    `).join('')}
                </ul>
            `;
            catalog.appendChild(categoryDiv);
        });
    }

    showRecipeBook() {
        this.displayRecipeCollection();
        this.showScreen('recipe-book');
    }

    displayRecipeCollection() {
        const collection = document.getElementById('recipe-collection');
        
        if (this.gameState.unlockedRecipes.length === 0) {
            collection.innerHTML = `
                <div class="empty-recipe-book">
                    <h3>📝 No Recipes Yet!</h3>
                    <p>Complete episodes to unlock delicious security recipes!</p>
                </div>
            `;
            return;
        }

        collection.innerHTML = '';
        this.gameState.unlockedRecipes.forEach(recipe => {
            const recipeCard = document.createElement('div');
            recipeCard.className = 'recipe-card';
            recipeCard.innerHTML = `
                <div class="recipe-header">
                    <div class="recipe-icon">${recipe.icon}</div>
                    <div class="recipe-title">${recipe.name}</div>
                    <span class="recipe-difficulty ${recipe.difficulty}">${recipe.difficulty}</span>
                </div>
                <div class="recipe-ingredients">
                    <h4>Ingredients:</h4>
                    <div class="ingredients-in-recipe">
                        ${recipe.ingredients.map(ing => `
                            <span class="recipe-ingredient">
                                ${ing.emoji} ${ing.name}
                            </span>
                        `).join('')}
                    </div>
                </div>
                <div class="recipe-description">
                    <p><strong>Purpose:</strong> ${recipe.purpose}</p>
                    <p><strong>Rating:</strong> ${recipe.rating}/5 ⭐</p>
                </div>
            `;
            collection.appendChild(recipeCard);
        });
    }

    // Episode Management
    startShow() {
        this.displayEpisodesList();
        this.showScreen('episode-selection');
    }

    displayEpisodesList() {
        const episodesList = document.getElementById('episodes-list');
        episodesList.innerHTML = '';

        this.episodes.forEach(episode => {
            const isCompleted = this.gameState.completedEpisodes.includes(episode.id);
            const episodeCard = document.createElement('div');
            episodeCard.className = 'episode-card';
            if (isCompleted) episodeCard.classList.add('completed');
            
            episodeCard.onclick = () => this.selectEpisode(episode);
            
            episodeCard.innerHTML = `
                <div class="episode-header">
                    <div class="episode-icon">${episode.icon}</div>
                    <div class="episode-title">${episode.title}</div>
                    <span class="recipe-difficulty ${episode.difficulty}">${episode.difficulty}</span>
                </div>
                <div class="episode-description">
                    <p>${episode.description}</p>
                    <p><strong>Challenge:</strong> ${episode.challenge}</p>
                </div>
                ${isCompleted ? '<div class="completion-badge">✅ Completed</div>' : ''}
            `;
            episodesList.appendChild(episodeCard);
        });
    }

    selectEpisode(episode) {
        this.gameState.currentEpisode = episode;
        this.startCooking();
    }

    startCooking() {
        this.gameState.currentRecipe = [];
        this.displayCookingStage();
        this.showScreen('cooking-stage');
    }

    displayCookingStage() {
        const episode = this.gameState.currentEpisode;
        
        // Update episode info
        document.getElementById('current-episode').textContent = `Episode: ${episode.title}`;
        document.getElementById('episode-challenge').textContent = `Challenge: ${episode.challenge}`;
        
        // Display available ingredients
        this.displayAvailableIngredients();
        
        // Clear recipe bowl
        this.updateRecipeBowl();
        
        // Show cooking tips
        this.showCookingTips();
    }

    displayAvailableIngredients() {
        const ingredientsGrid = document.getElementById('available-ingredients');
        ingredientsGrid.innerHTML = '';

        // Get all ingredients from all categories
        Object.keys(this.ingredientCategories).forEach(categoryKey => {
            const category = this.ingredientCategories[categoryKey];
            category.ingredients.forEach(ingredient => {
                const ingredientCard = document.createElement('div');
                ingredientCard.className = 'ingredient-card';
                ingredientCard.dataset.ingredientId = ingredient.id;
                ingredientCard.dataset.category = categoryKey;
                
                ingredientCard.onclick = () => this.selectIngredient(ingredient, categoryKey);
                
                ingredientCard.innerHTML = `
                    <div class="ingredient-icon">${ingredient.emoji}</div>
                    <div class="ingredient-name">${ingredient.name}</div>
                `;
                
                ingredientsGrid.appendChild(ingredientCard);
            });
        });
    }

    selectIngredient(ingredient, category) {
        const episode = this.gameState.currentEpisode;
        
        // Check if already selected
        if (this.gameState.currentRecipe.find(r => r.id === ingredient.id)) {
            return; // Already in recipe
        }
        
        // Check max ingredients
        if (this.gameState.currentRecipe.length >= episode.maxIngredients) {
            alert(`You can only use ${episode.maxIngredients} ingredients for this recipe!`);
            return;
        }
        
        // Add to recipe
        this.gameState.currentRecipe.push({
            ...ingredient,
            category: category
        });
        
        // Update UI
        this.updateRecipeBowl();
        this.updateIngredientSelection();
        this.showCookingTips();
    }

    removeIngredient(ingredientId) {
        this.gameState.currentRecipe = this.gameState.currentRecipe.filter(ing => ing.id !== ingredientId);
        this.updateRecipeBowl();
        this.updateIngredientSelection();
        this.showCookingTips();
    }

    clearRecipe() {
        this.gameState.currentRecipe = [];
        this.updateRecipeBowl();
        this.updateIngredientSelection();
        this.showCookingTips();
    }

    updateRecipeBowl() {
        const bowl = document.getElementById('recipe-bowl');
        const cookButton = document.getElementById('cook-recipe');
        
        if (this.gameState.currentRecipe.length === 0) {
            bowl.innerHTML = `
                <div class="bowl-placeholder">
                    <p>Drag ingredients here to create your recipe!</p>
                    <div class="bowl-icon">🥣</div>
                </div>
            `;
            cookButton.disabled = true;
        } else {
            bowl.innerHTML = this.gameState.currentRecipe.map(ingredient => `
                <div class="recipe-ingredient">
                    <span>${ingredient.emoji} ${ingredient.name}</span>
                    <button class="remove-btn" onclick="game.removeIngredient('${ingredient.id}')">×</button>
                </div>
            `).join('');
            
            const minIngredients = this.gameState.currentEpisode.minIngredients;
            cookButton.disabled = this.gameState.currentRecipe.length < minIngredients;
        }
    }

    updateIngredientSelection() {
        // Update visual selection state
        document.querySelectorAll('.ingredient-card').forEach(card => {
            const ingredientId = card.dataset.ingredientId;
            const isSelected = this.gameState.currentRecipe.find(r => r.id === ingredientId);
            card.classList.toggle('selected', !!isSelected);
        });
    }

    showCookingTips() {
        const tips = this.gameState.currentEpisode.tips;
        const tipElement = document.getElementById('current-tip');
        const randomTip = tips[Math.floor(Math.random() * tips.length)];
        tipElement.textContent = randomTip;
    }

    // Recipe Cooking and Presentation
    cookRecipe() {
        if (this.gameState.currentRecipe.length < this.gameState.currentEpisode.minIngredients) {
            alert(`You need at least ${this.gameState.currentEpisode.minIngredients} ingredients for this recipe!`);
            return;
        }

        this.preparePresentation();
        this.showScreen('presentation');
    }

    preparePresentation() {
        const episode = this.gameState.currentEpisode;
        const recipe = this.gameState.currentRecipe;
        
        // Generate recipe name
        const recipeName = this.generateRecipeName(episode, recipe);
        document.getElementById('recipe-name').textContent = recipeName;
        
        // Display recipe ingredients
        const ingredientsDisplay = document.getElementById('recipe-ingredients-display');
        ingredientsDisplay.innerHTML = recipe.map(ingredient => `
            <div class="recipe-ingredient">
                ${ingredient.emoji} ${ingredient.name}
            </div>
        `).join('');
        
        // Generate presentation script
        const script = this.generatePresentationScript(episode, recipe);
        document.getElementById('presentation-script').textContent = script;
        
        // Start audience reactions
        this.startAudienceReactions();
        
        // Update viewer count
        this.updateViewerCount();
    }

    generateRecipeName(episode, recipe) {
        const adjectives = ['Delicious', 'Perfect', 'Ultimate', 'Supreme', 'Masterful', 'Legendary'];
        const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        return `${adjective} ${episode.title}`;
    }

    generatePresentationScript(episode, recipe) {
        const categoryNames = {
            detection: 'detection spices',
            protection: 'protection proteins', 
            education: 'education essentials',
            technical: 'technical tools',
            human: 'human habits'
        };
        
        const categoriesUsed = [...new Set(recipe.map(r => r.category))];
        const categoryText = categoriesUsed.map(cat => categoryNames[cat]).join(', ');
        
        return `Welcome back to Chef Cyber's Kitchen! Today we're preparing a ${episode.title} to tackle ${episode.challenge.toLowerCase()}. 

I've carefully selected ${recipe.length} premium ingredients including ${categoryText}. Each ingredient works together to create a comprehensive defense against phishing attacks.

The secret to this recipe is combining ${recipe[0].name} with ${recipe[1]?.name || 'our other ingredients'} to create multiple layers of protection. Remember, cybersecurity is just like cooking - it's all about the right combination of quality ingredients!

Let's see how our audience reacts to this delicious security recipe!`;
    }

    startAudienceReactions() {
        const feedbackStream = document.getElementById('audience-feedback');
        feedbackStream.innerHTML = '';
        
        // Simulate live comments
        setTimeout(() => this.addAudienceComment(), 1000);
        setTimeout(() => this.addAudienceComment(), 3000);
        setTimeout(() => this.addAudienceComment(), 5000);
    }

    addAudienceComment() {
        const feedbackStream = document.getElementById('audience-feedback');
        const allComments = [...this.audienceComments.positive, ...this.audienceComments.neutral, ...this.audienceComments.negative];
        const comment = allComments[Math.floor(Math.random() * allComments.length)];
        
        const commentDiv = document.createElement('div');
        commentDiv.className = 'audience-comment';
        commentDiv.innerHTML = `
            <div class="comment-author">${comment.author}:</div>
            <div class="comment-text">${comment.text}</div>
        `;
        
        feedbackStream.appendChild(commentDiv);
        feedbackStream.scrollTop = feedbackStream.scrollHeight;
    }

    updateViewerCount() {
        const viewerCount = document.getElementById('viewer-count');
        const count = 800 + Math.floor(Math.random() * 1000);
        viewerCount.textContent = count.toLocaleString();
        
        // Gradually increase viewer count
        setInterval(() => {
            const currentCount = parseInt(viewerCount.textContent.replace(/,/g, ''));
            const newCount = currentCount + Math.floor(Math.random() * 20);
            viewerCount.textContent = newCount.toLocaleString();
        }, 3000);
    }

    // Results and Scoring
    deliverPresentation() {
        const score = this.calculateRecipeScore();
        this.displayResults(score);
        this.showScreen('results');
    }

    calculateRecipeScore() {
        const episode = this.gameState.currentEpisode;
        const recipe = this.gameState.currentRecipe;
        let score = 0;
        let maxScore = 100;
        
        // Ingredient relevance (40 points)
        const relevantIngredients = recipe.filter(ing => 
            episode.optimalIngredients.includes(ing.id)
        ).length;
        score += (relevantIngredients / episode.optimalIngredients.length) * 40;
        
        // Category coverage (30 points)
        const usedCategories = [...new Set(recipe.map(r => r.category))];
        const requiredCategories = episode.requiredCategories;
        const categoryScore = usedCategories.filter(cat => 
            requiredCategories.includes(cat)
        ).length / requiredCategories.length;
        score += categoryScore * 30;
        
        // Recipe balance (20 points)
        const balanceScore = Math.min(usedCategories.length / 3, 1); // Encourage diversity
        score += balanceScore * 20;
        
        // Ingredient count optimization (10 points)
        const optimalCount = Math.max(episode.minIngredients + 1, episode.maxIngredients - 1);
        const countPenalty = Math.abs(recipe.length - optimalCount) * 2;
        score += Math.max(0, 10 - countPenalty);
        
        return Math.round(Math.max(0, Math.min(maxScore, score)));
    }

    displayResults(score) {
        // Update title based on score
        const resultTitle = document.getElementById('results-title');
        if (score >= 80) resultTitle.textContent = '🏆 OUTSTANDING RECIPE!';
        else if (score >= 60) resultTitle.textContent = '⭐ GREAT COOKING!';
        else if (score >= 40) resultTitle.textContent = '👍 GOOD EFFORT!';
        else resultTitle.textContent = '📚 KEEP PRACTICING!';
        
        // Recipe rating
        const stars = Math.ceil(score / 20);
        document.getElementById('recipe-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(5 - stars);
        
        let ratingText = '';
        if (score >= 80) ratingText = 'Michelin-Star Security Recipe!';
        else if (score >= 60) ratingText = 'Delicious and Secure!';
        else if (score >= 40) ratingText = 'Tasty, but could use more seasoning';
        else ratingText = 'Needs more cooking time';
        
        document.getElementById('rating-text').textContent = ratingText;
        
        // Audience score
        document.getElementById('audience-score').textContent = score;
        
        let audienceComment = '';
        if (score >= 80) audienceComment = 'The audience absolutely loved your creative and comprehensive approach!';
        else if (score >= 60) audienceComment = 'Great recipe! The audience enjoyed your security cooking!';
        else if (score >= 40) audienceComment = 'Good effort! The audience thinks you\'re improving!';
        else audienceComment = 'The audience encourages you to keep practicing!';
        
        document.getElementById('audience-comment').textContent = audienceComment;
        
        // Detailed feedback
        this.generateDetailedFeedback(score);
        
        // Handle recipe unlock and progress
        this.handleEpisodeCompletion(score);
    }

    generateDetailedFeedback(score) {
        const episode = this.gameState.currentEpisode;
        const recipe = this.gameState.currentRecipe;
        const feedback = document.getElementById('judges-feedback');
        
        let feedbackText = '';
        
        // Category analysis
        const usedCategories = [...new Set(recipe.map(r => r.category))];
        const requiredCategories = episode.requiredCategories;
        const missingCategories = requiredCategories.filter(cat => !usedCategories.includes(cat));
        
        if (missingCategories.length > 0) {
            const categoryNames = {
                detection: 'detection spices',
                protection: 'protection proteins',
                education: 'education essentials',
                technical: 'technical tools',
                human: 'human habits'
            };
            feedbackText += `Consider adding ${missingCategories.map(cat => categoryNames[cat]).join(' and ')} for a more complete recipe. `;
        }
        
        // Optimal ingredients feedback
        const optimalUsed = recipe.filter(ing => episode.optimalIngredients.includes(ing.id)).length;
        const optimalTotal = episode.optimalIngredients.length;
        
        if (optimalUsed === optimalTotal) {
            feedbackText += 'Perfect ingredient selection! You used all the key ingredients for this challenge. ';
        } else if (optimalUsed >= optimalTotal * 0.7) {
            feedbackText += 'Great ingredient choices! You captured most of the essential elements. ';
        } else {
            feedbackText += 'Good foundation, but consider incorporating more specific ingredients for this type of phishing attack. ';
        }
        
        // Overall encouragement
        if (score >= 80) {
            feedbackText += 'You\'ve mastered this recipe! Your cybersecurity cooking skills are truly impressive!';
        } else if (score >= 60) {
            feedbackText += 'Well done! You\'re becoming quite the cybersecurity chef!';
        } else {
            feedbackText += 'Keep experimenting with different ingredient combinations. Every great chef started as a beginner!';
        }
        
        feedback.textContent = feedbackText;
    }

    handleEpisodeCompletion(score) {
        const episode = this.gameState.currentEpisode;
        
        // Mark episode as completed
        if (!this.gameState.completedEpisodes.includes(episode.id)) {
            this.gameState.completedEpisodes.push(episode.id);
            this.gameState.episodesCompleted++;
        }
        
        // Add recipe to collection
        const recipeName = document.getElementById('recipe-name').textContent;
        const newRecipe = {
            id: episode.id,
            name: recipeName,
            icon: episode.icon,
            difficulty: episode.difficulty,
            purpose: episode.challenge,
            ingredients: this.gameState.currentRecipe,
            rating: Math.ceil(score / 20)
        };
        
        // Update or add recipe
        const existingIndex = this.gameState.unlockedRecipes.findIndex(r => r.id === episode.id);
        if (existingIndex >= 0) {
            // Only update if new score is better
            if (newRecipe.rating > this.gameState.unlockedRecipes[existingIndex].rating) {
                this.gameState.unlockedRecipes[existingIndex] = newRecipe;
            }
        } else {
            this.gameState.unlockedRecipes.push(newRecipe);
            this.gameState.recipesMastered++;
        }
        
        // Show unlock notification
        const unlockDiv = document.getElementById('recipe-unlock');
        document.getElementById('unlocked-recipe-name').textContent = recipeName;
        unlockDiv.style.display = 'block';
        
        // Update audience rating
        this.updateAudienceRating();
        
        // Save progress
        this.saveGameState();
    }
}

// Global Game Instance
let game;

// Global Functions (called by HTML)
function showMainMenu() {
    game.showScreen('main-menu');
    game.updateMainMenuStats();
}

function startShow() {
    game.startShow();
}

function showRecipeBook() {
    game.showRecipeBook();
}

function showIngredients() {
    game.showIngredientsGuide();
}

function showInstructions() {
    game.showScreen('instructions');
}

function showEpisodeSelection() {
    game.displayEpisodesList();
    game.showScreen('episode-selection');
}

function clearRecipe() {
    game.clearRecipe();
}

function cookRecipe() {
    game.cookRecipe();
}

function deliverPresentation() {
    game.deliverPresentation();
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    game = new PhishingCookingShow();
});