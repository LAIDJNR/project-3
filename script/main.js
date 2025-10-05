function sumDistinctElements(set1, set2) {
    let sum = 0;
    
    // Check elements in set1 that are not in set2
    for (let i = 0; i < set1.length; i++) {
        let found = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set1[i];
        }
    }
    
    // Check elements in set2 that are not in set1
    for (let i = 0; i < set2.length; i++) {
        let found = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            sum += set2[i];
        }
    }
    
    return sum;
}

// Test the function
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];
const result = sumDistinctElements(set1, set2);
console.log(`Sum of distinct elements: ${result}`); // Output: 13


//PROBLEM 2
function dotProductProcedure(v1, v2, ps) {
    /**
     * Procedure that calculates dot product and stores result in ps object
     * Uses pass by reference through object property
     */
    ps.value = 0; // Initialize using object property
    for (let i = 0; i < v1.length; i++) {
        ps.value += v1[i] * v2[i];
    }
}

function checkOrthogonalVectorsPairs(vectorsPairs) {
    /**
     * Algorithm to check orthogonal vectors for n pairs using procedure
     */
    const results = [];
    
    for (let i = 0; i < vectorsPairs.length; i++) {
        const [v1, v2] = vectorsPairs[i];
        
        // Create an object to simulate pass by reference
        const ps = { value: 0 }; // ps.value will store the dot product result
        
        // Call procedure to calculate dot product
        dotProductProcedure(v1, v2, ps);
        
        // Check if vectors are orthogonal (dot product is 0)
        const isOrthogonal = (ps.value === 0);
        results.push({
            pairNumber: i + 1,
            dotProduct: ps.value,
            isOrthogonal: isOrthogonal
        });
    }
    
    return results;
}

// Test with procedure approach
const vectorsPairs = [
    [[1, 2, 3], [4, 5, 6]],      // Not orthogonal
    [[1, 0, -1], [1, 2, 1]],     // Not orthogonal  
    [[1, 2], [-2, 1]],           // Orthogonal
    [[2, -1], [1, 2]],           // Orthogonal
];

console.log("Using Procedure Approach:");
const results = checkOrthogonalVectorsPairs(vectorsPairs);
results.forEach(result => {
    const status = result.isOrthogonal ? "Orthogonal" : "Not Orthogonal";
    console.log(`Pair ${result.pairNumber}: Dot Product = ${result.dotProduct}, ${status}`);
});
