// GitHub API base URL
const GITHUB_API = 'https://api.github.com';

// Roast templates organized by category
const roastTemplates = {
    noRepos: [
        "Looks like your GitHub is emptier than a deleted node_modules folder. Even 'Hello World' is too much commitment for you!",
        "Your repository count is zero. I've seen more code in a deleted file. Time to start coding, maybe?",
        "No repositories? Your GitHub profile is like a README without any actual content - just empty promises!"
    ],
    fewRepos: [
        "With only {count} repos, you're like a developer who only commits on Fridays. Consistency? Never heard of it!",
        "{count} repositories? That's less than my daily coffee count. You're either very selective or very... inactive.",
        "I've seen more activity in a deprecated library than in your {count} repositories!"
    ],
    manyRepos: [
        "Wow, {count} repositories! You're like that person who forks everything but never actually contributes. Quantity over quality, I see!",
        "{count} repos? You're either a coding machine or you just can't decide which project to abandon next!",
        "With {count} repositories, you're the GitHub equivalent of a hoarder. How many of these are actually maintained?"
    ],
    mostlyForks: [
        "Your repos are {forkPercent}% forks. You're like a developer who only knows how to copy-paste. Originality? What's that?",
        "I see you're a professional fork collector! {forkPercent}% of your repos are forks. When are you going to write your own code?",
        "Your GitHub is {forkPercent}% forks. You're the human equivalent of 'git clone' - all copy, no create!"
    ],
    noCommits: [
        "Your repositories have fewer commits than a deleted branch. Are you coding or just collecting empty folders?",
        "I've seen more commits in a single README update than in all your repos combined!",
        "Your commit history is like a ghost town - lots of repos, zero activity. Very spooky!"
    ],
    singleLanguage: [
        "You only code in {language}? That's like eating the same meal every day. Variety is the spice of life, my friend!",
        "A {language}-only developer? You're like a one-trick pony, but the trick is just... using one language.",
        "All your code is in {language}. I bet you think 'npm install' is a programming language too!"
    ],
    manyLanguages: [
        "You use {count} different languages? You're like a developer who can't commit to anything. Jack of all trades, master of... well, let's see!",
        "{count} languages across your repos? You're either a polyglot genius or you just can't stick with one stack!",
        "Wow, {count} languages! You're like a coding chameleon - constantly changing, never mastering any!"
    ],
    testRepos: [
        "Your repo names read like a test suite: 'test', 'testing', 'my-test'. Are you even shipping real projects?",
        "I see you're a professional test repository creator! When are you going to build something that doesn't have 'test' in the name?",
        "Your repositories are {testPercent}% test projects. You're like a developer who only writes unit tests but never the actual code!"
    ],
    helloWorld: [
        "I found a 'Hello World' repo. How original! Next you'll be pushing a 'foo' and 'bar' repository.",
        "A Hello World repository? You're like a developer stuck in tutorial hell. Time to graduate, maybe?",
        "Hello World repos? You're the GitHub equivalent of someone who only knows how to say 'hello' in every language!"
    ],
    noDescription: [
        "Most of your repos have no descriptions. You're like a developer who writes code but can't write a single sentence about it!",
        "No README? No description? Your repos are like mystery boxes - nobody knows what's inside, including you probably!",
        "Your repositories are {noDescPercent}% description-less. You're like a chef who cooks but never names the dish!"
    ],
    archived: [
        "You've archived {archivedPercent}% of your repos. You're like a developer who starts projects but never finishes them. Classic!",
        "So many archived repos! You're the GitHub equivalent of someone who buys gym memberships but never goes.",
        "{archivedPercent}% archived? You're like a serial project abandoner. Commitment issues much?"
    ],
    generic: [
        "Your GitHub profile is like a portfolio of abandoned dreams. So many repos, so little maintenance!",
        "I've analyzed your code, and I have one question: do you even code, bro?",
        "Your repositories tell a story... of someone who really likes creating new projects but not finishing them!",
        "Looking at your GitHub, I can see you're a developer who believes in quantity over quality. Bold strategy!"
    ]
};

// Language-specific roasts
const languageRoasts = {
    'JavaScript': "JavaScript? So you're the reason we have 'npm install' taking 5 minutes!",
    'TypeScript': "TypeScript? At least you're trying to be type-safe. Too bad your code isn't!",
    'Python': "Python? You're like a developer who chose the easy path. Real developers use assembly! (Just kidding... or am I?)",
    'Java': "Java? You're like a developer stuck in 2010. Spring Boot called, it wants its framework back!",
    'C++': "C++? You're either a masochist or you actually know what you're doing. I'm betting on the first one!",
    'HTML': "HTML as a language? That's like saying you're a chef because you can make toast!",
    'CSS': "CSS? You're like a developer who thinks styling is programming. Close, but no cigar!",
    'Shell': "Shell scripts? You're like a developer who never left the terminal. GUI? Never heard of it!",
    'Go': "Go? You're like a developer who jumped on the bandwagon. At least you're not using PHP!",
    'Rust': "Rust? You're like a developer who enjoys pain. But hey, at least your code won't segfault!"
};

// Analyze repositories and generate roast
function analyzeRepos(repos, userData) {
    const analysis = {
        totalRepos: repos.length,
        forks: repos.filter(r => r.fork).length,
        originalRepos: repos.filter(r => !r.fork).length,
        languages: new Set(),
        totalCommits: 0,
        testRepos: 0,
        helloWorldRepos: 0,
        noDescription: 0,
        archived: 0,
        publicRepos: repos.filter(r => !r.private).length
    };

    repos.forEach(repo => {
        // Count languages
        if (repo.language) {
            analysis.languages.add(repo.language);
        }

        // Check for test repos
        const repoName = repo.name.toLowerCase();
        if (repoName.includes('test') || repoName.includes('testing') || repoName.includes('demo')) {
            analysis.testRepos++;
        }

        // Check for hello world
        if (repoName.includes('hello') || repoName.includes('helloworld') || repoName === 'hello-world') {
            analysis.helloWorldRepos++;
        }

        // Check descriptions
        if (!repo.description || repo.description.trim() === '') {
            analysis.noDescription++;
        }

        // Check archived
        if (repo.archived) {
            analysis.archived++;
        }
    });

    return analysis;
}

// Generate custom roast based on analysis
function generateCustomRoast(analysis, userData) {
    const roasts = [];
    const totalRepos = analysis.totalRepos;
    const forkPercent = totalRepos > 0 ? Math.round((analysis.forks / totalRepos) * 100) : 0;
    const testPercent = totalRepos > 0 ? Math.round((analysis.testRepos / totalRepos) * 100) : 0;
    const noDescPercent = totalRepos > 0 ? Math.round((analysis.noDescription / totalRepos) * 100) : 0;
    const archivedPercent = totalRepos > 0 ? Math.round((analysis.archived / totalRepos) * 100) : 0;
    const languageCount = analysis.languages.size;
    const languages = Array.from(analysis.languages);

    // No repos
    if (totalRepos === 0) {
        roasts.push(getRandomRoast(roastTemplates.noRepos));
    }
    // Few repos
    else if (totalRepos <= 3) {
        roasts.push(getRandomRoast(roastTemplates.fewRepos).replace('{count}', totalRepos));
    }
    // Many repos
    else if (totalRepos > 20) {
        roasts.push(getRandomRoast(roastTemplates.manyRepos).replace('{count}', totalRepos));
    }

    // Mostly forks
    if (forkPercent > 70 && totalRepos > 0) {
        roasts.push(getRandomRoast(roastTemplates.mostlyForks)
            .replace('{forkPercent}', forkPercent));
    }

    // Test repos
    if (testPercent > 30 && totalRepos > 0) {
        roasts.push(getRandomRoast(roastTemplates.testRepos)
            .replace('{testPercent}', testPercent));
    }

    // Hello World repos
    if (analysis.helloWorldRepos > 0) {
        roasts.push(getRandomRoast(roastTemplates.helloWorld));
    }

    // Single language
    if (languageCount === 1 && languages[0]) {
        const langRoast = languageRoasts[languages[0]] || 
            getRandomRoast(roastTemplates.singleLanguage).replace('{language}', languages[0]);
        roasts.push(langRoast);
    }
    // Many languages
    else if (languageCount > 5) {
        roasts.push(getRandomRoast(roastTemplates.manyLanguages).replace('{count}', languageCount));
    }

    // No descriptions
    if (noDescPercent > 50 && totalRepos > 0) {
        roasts.push(getRandomRoast(roastTemplates.noDescription)
            .replace('{noDescPercent}', noDescPercent));
    }

    // Archived repos
    if (archivedPercent > 40 && totalRepos > 0) {
        roasts.push(getRandomRoast(roastTemplates.archived)
            .replace('{archivedPercent}', archivedPercent));
    }

    // If no specific roasts, add generic ones
    if (roasts.length === 0) {
        roasts.push(getRandomRoast(roastTemplates.generic));
    }

    // Combine roasts
    return roasts.join(' ');
}

function getRandomRoast(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Fetch user data from GitHub API
async function fetchUserData(username) {
    try {
        const response = await fetch(`${GITHUB_API}/users/${username}`);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('User not found! Check the username and try again.');
            }
            throw new Error(`GitHub API error: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        throw error;
    }
}

// Fetch user repositories
async function fetchUserRepos(username) {
    try {
        const repos = [];
        let page = 1;
        const perPage = 100;

        while (true) {
            const response = await fetch(
                `${GITHUB_API}/users/${username}/repos?per_page=${perPage}&page=${page}&sort=updated`
            );
            
            if (!response.ok) {
                throw new Error(`Failed to fetch repositories: ${response.status}`);
            }

            const data = await response.json();
            if (data.length === 0) break;
            
            repos.push(...data);
            
            // GitHub API limits to 100 repos per page, but we'll fetch up to 100 repos for performance
            if (data.length < perPage || repos.length >= 100) break;
            page++;
        }

        return repos;
    } catch (error) {
        throw error;
    }
}

// Main function to generate roast
async function generateRoast() {
    const username = document.getElementById('username').value.trim();
    
    if (!username) {
        showError('Please enter a GitHub username!');
        return;
    }

    // Hide previous results
    document.getElementById('roastResult').style.display = 'none';
    document.getElementById('error').style.display = 'none';
    
    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('roastBtn').disabled = true;

    try {
        // Fetch user data and repositories in parallel
        const [userData, repos] = await Promise.all([
            fetchUserData(username),
            fetchUserRepos(username)
        ]);

        // Analyze repositories
        const analysis = analyzeRepos(repos, userData);

        // Generate roast
        const roast = generateCustomRoast(analysis, userData);

        // Display results
        displayResults(userData, roast);

    } catch (error) {
        showError(error.message || 'Something went wrong! Please try again.');
    } finally {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('roastBtn').disabled = false;
    }
}

// Display roast results
function displayResults(userData, roast) {
    document.getElementById('avatar').src = userData.avatar_url || '';
    document.getElementById('displayName').textContent = userData.name || userData.login;
    document.getElementById('userBio').textContent = userData.bio || 'No bio provided.';
    document.getElementById('roastText').textContent = roast;
    document.getElementById('roastResult').style.display = 'block';
}

// Show error message
function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Allow Enter key to submit
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('username').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            generateRoast();
        }
    });
});

