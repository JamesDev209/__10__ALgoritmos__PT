class LRUCache {
    constructor(capacity) {
        this.capacity = capacity; // Tamaño máximo de la caché
        this.cache = new Map(); // Map mantiene el orden de inserción
    }

    /**
     * Obtiene un valor del cache
     * @param {string} key - Clave a buscar
     * @returns {any} Valor encontrado o null
     */
    get(key) {
        if (!this.cache.has(key)) return null;

        // Si la clave existe, la volvemos "reciente"
        const value = this.cache.get(key);
        this.cache.delete(key); // eliminamos la posición actual
        this.cache.set(key, value); // reinsertamos al final (más reciente)
        return value;
    }
    

    /**
     * Almacena un valor en el cache
     * @param {string} key - Clave
     * @param {any} value - Valor a almacenar
     */
    put(key, value) {
        // Si la clave ya existe, la eliminamos para actualizar el orden
        if (this.cache.has(key)) {
        this.cache.delete(key);
        }
        // Si llegamos al límite, eliminamos el más antiguo
        else if (this.cache.size >= this.capacity) {
        const oldestKey = this.cache.keys().next().value; // primer elemento
        this.cache.delete(oldestKey);
        }
        this.cache.set(key, value);
    }
    }

// 🔍 Ejemplo de uso:
const cache = new LRUCache(3);
cache.put("a", 1);
cache.put("b", 2);
cache.put("c", 3);
console.log([...cache.cache.keys()]); // ['a','b','c']

cache.get("a"); // 'a' se vuelve reciente
cache.put("d", 4); // elimina 'b' (menos usado recientemente)
console.log([...cache.cache.keys()]); // ['c','a','d']

console.log(cache.get("b")); // null (ya fue eliminado)
console.log(cache.get("a")); // 1
