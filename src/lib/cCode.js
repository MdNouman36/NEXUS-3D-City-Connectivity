export const C_SECTIONS = [
  {
    id: "structure",
    label: "Graph creation",
    code: `#include <stdio.h>
#include <string.h>

#define MAX 20            /* maximum cities */

/* ---- city graph: undirected, unweighted ---- */
typedef struct {
    int  n;                       /* number of cities          */
    char city[MAX][32];           /* city names                */
    int  adj[MAX][MAX];           /* adjacency matrix          */
} Graph;

void initGraph(Graph *g) {
    int i, j;
    g->n = 0;
    for (i = 0; i < MAX; i++)
        for (j = 0; j < MAX; j++)
            g->adj[i][j] = 0;
}

/* returns the index of the new city, or -1 when full */
int addCity(Graph *g, char name[]) {
    if (g->n >= MAX) return -1;
    strcpy(g->city[g->n], name);
    return g->n++;
}

int findCity(Graph *g, char name[]) {
    int i;
    for (i = 0; i < g->n; i++)
        if (strcmp(g->city[i], name) == 0) return i;
    return -1;
}

/* undirected edge: both cells are set */
void addRoad(Graph *g, int a, int b) {
    if (a == b || a < 0 || b < 0) return;
    g->adj[a][b] = 1;
    g->adj[b][a] = 1;
}

void removeRoad(Graph *g, int a, int b) {
    if (a < 0 || b < 0) return;
    g->adj[a][b] = 0;
    g->adj[b][a] = 0;
}`,
  },
  {
    id: "matrix",
    label: "Adjacency matrix",
    code: `/* ---- display the adjacency matrix ---- */
void displayGraph(Graph *g) {
    int i, j;

    printf("\\nAdjacency Matrix (%d cities)\\n\\n", g->n);

    printf("%-14s", "");
    for (i = 0; i < g->n; i++)
        printf("%-14s", g->city[i]);
    printf("\\n");

    for (i = 0; i < g->n; i++) {
        printf("%-14s", g->city[i]);
        for (j = 0; j < g->n; j++)
            printf("%-14d", g->adj[i][j]);
        printf("\\n");
    }
}

/* ---- adjacency list view ---- */
void displayList(Graph *g) {
    int i, j;
    for (i = 0; i < g->n; i++) {
        printf("%s -> ", g->city[i]);
        for (j = 0; j < g->n; j++)
            if (g->adj[i][j]) printf("%s, ", g->city[j]);
        printf("\\n");
    }
}`,
  },
  {
    id: "bfs",
    label: "BFS traversal",
    code: `/* ---- breadth first search using a simple queue ---- */
void bfs(Graph *g, int start, int visited[]) {
    int queue[MAX];
    int front = 0, rear = 0;
    int i, u, v;

    for (i = 0; i < g->n; i++) visited[i] = 0;

    visited[start] = 1;
    queue[rear++] = start;              /* enqueue the start city */

    printf("BFS order: ");

    while (front < rear) {
        u = queue[front++];             /* dequeue the front city */
        printf("%s ", g->city[u]);

        for (v = 0; v < g->n; v++) {
            if (g->adj[u][v] && !visited[v]) {
                visited[v] = 1;         /* mark on enqueue        */
                queue[rear++] = v;      /* enqueue the neighbour  */
            }
        }
    }
    printf("\\n");
}`,
  },
  {
    id: "reach",
    label: "Reachability",
    code: `/* ---- every city reachable from one city ---- */
void reachableCities(Graph *g, int start) {
    int visited[MAX];
    int i, count = 0;

    bfs(g, start, visited);             /* fills the visited array */

    printf("\\nReachable from %s: ", g->city[start]);
    for (i = 0; i < g->n; i++) {
        if (visited[i]) {
            printf("%s ", g->city[i]);
            count++;
        }
    }
    printf("\\nTotal: %d of %d cities\\n", count, g->n);
}`,
  },
  {
    id: "connect",
    label: "Connection check",
    code: `/* ---- are two cities connected by road? ---- */
int isConnected(Graph *g, int src, int dest) {
    int visited[MAX];
    bfs(g, src, visited);
    return visited[dest];               /* 1 = connected, 0 = not */
}

/* ---- BFS that also records the parent of each city,
        so the road path can be printed ---- */
int findPath(Graph *g, int src, int dest) {
    int visited[MAX] = {0}, parent[MAX];
    int queue[MAX], front = 0, rear = 0;
    int i, u, v, path[MAX], len = 0, cur;

    for (i = 0; i < g->n; i++) parent[i] = -1;

    visited[src] = 1;
    queue[rear++] = src;

    while (front < rear) {
        u = queue[front++];
        if (u == dest) break;
        for (v = 0; v < g->n; v++) {
            if (g->adj[u][v] && !visited[v]) {
                visited[v] = 1;
                parent[v] = u;
                queue[rear++] = v;
            }
        }
    }

    if (!visited[dest]) {
        printf("%s and %s are NOT connected\\n",
               g->city[src], g->city[dest]);
        return 0;
    }

    cur = dest;                         /* rebuild the path backwards */
    while (cur != -1) {
        path[len++] = cur;
        cur = parent[cur];
    }

    printf("Connected. Path: ");
    for (i = len - 1; i >= 0; i--)
        printf("%s%s", g->city[path[i]], i ? " -> " : "\\n");
    return 1;
}`,
  },
  {
    id: "menu",
    label: "Menu program",
    code: `int main(void) {
    Graph g;
    int choice, a, b;
    char name[32];

    initGraph(&g);

    /* sample network: 8 cities, 7 roads, 2 components */
    addCity(&g, "Bangalore");
    addCity(&g, "Mysore");
    addCity(&g, "Chennai");
    addCity(&g, "Hyderabad");
    addCity(&g, "Mangalore");
    addCity(&g, "Kochi");
    addCity(&g, "Mumbai");
    addCity(&g, "Pune");

    addRoad(&g, 0, 1);   /* Bangalore - Mysore    */
    addRoad(&g, 0, 2);   /* Bangalore - Chennai   */
    addRoad(&g, 0, 3);   /* Bangalore - Hyderabad */
    addRoad(&g, 1, 4);   /* Mysore    - Mangalore */
    addRoad(&g, 4, 5);   /* Mangalore - Kochi     */
    addRoad(&g, 3, 2);   /* Hyderabad - Chennai   */
    addRoad(&g, 6, 7);   /* Mumbai    - Pune      */

    do {
        printf("\\n1. Add city      2. Add road\\n");
        printf("3. Display graph 4. BFS traversal\\n");
        printf("5. Reachable     6. Connection check\\n");
        printf("0. Exit\\nChoice: ");
        scanf("%d", &choice);

        switch (choice) {
        case 1:
            printf("City name: ");
            scanf("%31s", name);
            if (addCity(&g, name) == -1)
                printf("Graph is full\\n");
            break;
        case 2:
            printf("First city: ");  scanf("%31s", name);
            a = findCity(&g, name);
            printf("Second city: "); scanf("%31s", name);
            b = findCity(&g, name);
            if (a < 0 || b < 0) printf("Unknown city\\n");
            else addRoad(&g, a, b);
            break;
        case 3:
            displayGraph(&g);
            displayList(&g);
            break;
        case 4: {
            int visited[MAX];
            printf("Start city: "); scanf("%31s", name);
            a = findCity(&g, name);
            if (a >= 0) bfs(&g, a, visited);
            break;
        }
        case 5:
            printf("Start city: "); scanf("%31s", name);
            a = findCity(&g, name);
            if (a >= 0) reachableCities(&g, a);
            break;
        case 6:
            printf("Source: ");      scanf("%31s", name);
            a = findCity(&g, name);
            printf("Destination: "); scanf("%31s", name);
            b = findCity(&g, name);
            if (a >= 0 && b >= 0) findPath(&g, a, b);
            break;
        }
    } while (choice != 0);

    return 0;
}`,
  },
];