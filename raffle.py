import random

def getRandomLetter():
    return chr(random.randint(65,90))

winningLetters = [getRandomLetter(),getRandomLetter(),getRandomLetter()]
allGuesses = []
guess = input("What is your guess? Please guess 3 letters")
allGuesses.append(guess)
playing = True
while playing:
    guess = input("What is your guess? Please guess 3 letters")
    if guess.lower() == "exit":
        playing = False
    else:
        allGuesses.append(guess)  
correctGuesses = []
for guess in allGuesses:  
    print(guess)
    numCorrectLetters = 0
    for letter in range(len(winningLetters)):
        if winningLetters[letter] == guess[letter].upper():
            numCorrectLetters += 1
    correctGuesses.append(numCorrectLetters)
print(f"Guess: {allGuesses}\nAnswer: {winningLetters}\nNumber correct: {correctGuesses}")