import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Template } from './Template';

@Entity()
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @OneToMany(() => Template, template => template.project)
  templates: Template[];
}
