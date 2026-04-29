export const courses = [
  {
    id: 1,
    title: "Full Stack Java Developer",
    description: "Master Java, Spring Boot, React, and MySQL with interview prep.",
    modules: [
      {
        id: 101,
        title: "Core Java",
        topics: [
          { id: 1001, title: "OOPs Concepts" },
          { id: 1002, title: "Collections Framework" }, // We will focus on this
          { id: 1003, title: "Exception Handling" },
        ],
      },
      {
        id: 102,
        title: "Spring Boot",
        topics: [
          { id: 2001, title: "IOC Container" },
          { id: 2002, title: "Dependency Injection" },
        ],
      },
    ],
  },
];

// Jab user kisi topic pe click karega (e.g., Collections -> HashMap)
export const topicContent = {
  1002: {
    title: "HashMap Internal Working",
    definition: "HashMap is a part of Java's collection framework. It stores data in Key-Value pairs. It uses a technique called Hashing to store data efficiently. It allows null values and one null key.",
    internalWorking: "Internally, HashMap uses an Array of Nodes (called buckets). When you insert a Key-Value pair:\n1. Java calculates the HashCode of the Key.\n2. It calculates the Index [hash & (n-1)].\n3. If the bucket is empty, it stores the node.\n4. If a node exists (Collision), it adds it to a LinkedList (or Red-Black Tree in Java 8+).",
    codeSnippet: `import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        // Create a HashMap
        HashMap<String, Integer> map = new HashMap<>();

        // Adding elements
        map.put("Rahul", 101);
        map.put("Amit", 102);

        // Accessing elements
        System.out.println(map.get("Rahul")); // Output: 101
    }
}`,
    interviewQuestions: [
      {
        id: 1,
        question: "What happens if two keys have the same HashCode?",
        answer: "This is called a Hash Collision. Java handles this by storing both items in the same bucket using a LinkedList. In Java 8, if the list grows beyond 8 nodes, it converts into a Balanced Tree for faster retrieval.",
      },
      {
        id: 2,
        question: "Is HashMap thread-safe?",
        answer: "No, HashMap is not synchronized. For thread safety, use ConcurrentHashMap.",
      },
    ],
  },
};