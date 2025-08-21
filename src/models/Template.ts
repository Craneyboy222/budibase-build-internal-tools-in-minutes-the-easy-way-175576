import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Project } from './Project';
import { Component } from './Component';

@Entity()
export class Template {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Project, project => project.templates)
  project: Project;

  @OneToMany(() => Component, component => component.template)
  components: Component[];
}
