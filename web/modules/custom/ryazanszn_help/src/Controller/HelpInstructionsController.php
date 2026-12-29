<?php

namespace Drupal\ryazanszn_help\Controller;

use Drupal\Core\Controller\ControllerBase;

/**
 * Controller for the «Инструкция по редактированию сайта» page.
 */
class HelpInstructionsController extends ControllerBase {

  /**
   * Renders the instruction page.
   *
   * Текст инструкции лежит в twig-шаблоне модуля
   * (templates/ryazanszn-help-instructions.html.twig) — это единая точка
   * правки для всех сайтов мультисайта.
   */
  public function content() {
    $module_path = \Drupal::service('extension.path.resolver')
      ->getPath('module', 'ryazanszn_help');
    // URL от корня сайта (учитывает установку в подкаталог); без имени хоста,
    // чтобы не зависеть от домена и работать на всех сайтах мультисайта.
    $img_path = \Drupal::request()->getBaseUrl() . '/' . $module_path . '/images';
    return [
      '#theme' => 'ryazanszn_help_instructions',
      '#img_path' => $img_path,
      '#attached' => [
        'library' => ['ryazanszn_help/instructions'],
      ],
    ];
  }

}
