export class DataGenerator {

  static generateUsername(prefix: string = 'user'): string {
    return `${prefix}_${Math.random().toString(36).substring(2, 8)}`;
  }

}