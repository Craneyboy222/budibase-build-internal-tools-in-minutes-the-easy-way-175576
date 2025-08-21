import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Template } from './Template';
import { DataSource } from './DataSource';

@Entity()
export class Component {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Template, template => template.components)
  template: Template;

  @ManyToOne(() => DataSource, dataSource => dataSource.components)
  dataSource: DataSource;
}
