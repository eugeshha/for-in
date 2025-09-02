import { orderByProps } from './index.js';

describe('orderByProps', () => {
  test('should sort properties according to order array first, then alphabetically', () => {
    const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
    const order = ['name', 'level'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 },
    ]);
  });

  test('should handle empty order array', () => {
    const obj = { name: 'мечник', health: 10, level: 2 };
    const order = [];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'health', value: 10 },
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
    ]);
  });

  test('should handle empty object', () => {
    const obj = {};
    const order = ['name', 'level'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([]);
  });

  test('should handle order array with non-existent keys', () => {
    const obj = { name: 'мечник', health: 10 };
    const order = ['level', 'name', 'attack'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'health', value: 10 },
    ]);
  });

  test('should handle single property object', () => {
    const obj = { name: 'мечник' };
    const order = ['name'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
    ]);
  });

  test('should handle object with all properties in order array', () => {
    const obj = { name: 'мечник', level: 2, health: 10 };
    const order = ['level', 'name', 'health'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'level', value: 2 },
      { key: 'name', value: 'мечник' },
      { key: 'health', value: 10 },
    ]);
  });

  test('should handle object with inherited properties', () => {
    const parent = { inherited: 'value' };
    const obj = Object.create(parent);
    obj.own = 'property';
    
    const order = ['own'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'own', value: 'property' },
      { key: 'inherited', value: 'value' },
    ]);
  });

  test('should handle object with undefined and null values', () => {
    const obj = { name: 'мечник', health: undefined, level: null, attack: 80 };
    const order = ['name', 'level'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: null },
      { key: 'attack', value: 80 },
      { key: 'health', value: undefined },
    ]);
  });

  test('should handle complex order array', () => {
    const obj = { 
      z: 1, 
      a: 2, 
      m: 3, 
      b: 4, 
      c: 5 
    };
    const order = ['m', 'a', 'z'];
    
    const result = orderByProps(obj, order);
    
    expect(result).toEqual([
      { key: 'm', value: 3 },
      { key: 'a', value: 2 },
      { key: 'z', value: 1 },
      { key: 'b', value: 4 },
      { key: 'c', value: 5 },
    ]);
  });
});
