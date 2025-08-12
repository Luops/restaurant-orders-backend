import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn() // Aqui vai ser gerado o ID
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string; // hash da senha

  @Column({ nullable: true })
  street: string;

  @Column({ nullable: true })
  number: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  state: string;

  @Column({ nullable: true })
  zipcode: string;

  @Column({ nullable: true })
  apartment: string;

  @Column({ nullable: true })
  phone: string;

  // Forma de pagamento preferida
  @Column({ nullable: true })
  preferredPaymentMethod?: 'card' | 'pix' | 'cash';

  // Somente para cartões — NÃO guarda o número real!
  @Column({ nullable: true })
  cardLast4?: string; // últimos 4 dígitos do cartão

  @Column({ nullable: true })
  cardBrand?: string; // Visa, MasterCard etc.

  @Column({ type: 'varchar', length: 20, default: 'client' })
  role: 'client' | 'employee' | 'admin';
}
